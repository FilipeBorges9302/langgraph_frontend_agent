import { RunnableConfig } from "@langchain/core/runnables";
import { Annotation, MessagesAnnotation, StateGraph } from "@langchain/langgraph";
import { ConfigurationSchema, ensureConfiguration } from "./configuration.js";
import { ChatGoogleGenerativeAI } from '@langchain/google-genai';
import { z } from "zod";
import { 
  alertDialog, 
  baseDialog, 
  companySelection, 
  confirmDialog, 
  dialogWrapper, 
  formDialog, 
  searchVirtualizedList, 
  virtualizedList 
} from "../data/component/components.js";

// * Map selected component names to their actual component objects
const componentMap = {
  "AlertDialog": alertDialog,
  "BaseDialog": baseDialog,
  "CompanySelection": companySelection,
  "ConfirmDialog": confirmDialog,
  "DialogWrapper": dialogWrapper,
  "FormDialog": formDialog,
  "SearchableVirtualizedList": searchVirtualizedList,
  "VirtualizedList": virtualizedList,
};

// * State Annotation
export const figmaConvertorStateAnnotation = Annotation.Root({
  ...MessagesAnnotation.spec,
  designSystemComponents: Annotation<string[]>,
  componentDescription: Annotation<string>,
  figmaRawData: Annotation<string | null>,
});

// *  Define the function that calls the model
async function callModel(
  state: typeof figmaConvertorStateAnnotation.State,
  config: RunnableConfig,
): Promise<typeof figmaConvertorStateAnnotation.Update> {

  // * Define the structured output
  const ZodStructuredOutput = z.object({
    components: z.array(z.string()),
    componentDescription: z.string(),
  });
  
  // * Call the LLM powering our agent. 
  const configuration = ensureConfiguration(config);

  // * Feel free to customize the prompt, model, and other logic!
  const model =  new ChatGoogleGenerativeAI({
    model: configuration.model,
    temperature: 0.1,
    maxOutputTokens: 8192,
  }).withStructuredOutput(ZodStructuredOutput);
  
  // * Call the model
  const response = await model.invoke([
    {
      role: "system",
      content: configuration.systemPromptTemplate
      .replace("{figmaRawData}", state.figmaRawData || "")
    },
    ...state.messages,
  ]);

  const rawComponents = response.components?.length > 0 ? response.components
    .map(componentName => componentMap[componentName as keyof typeof componentMap])
    .filter(component => component !== undefined)
    .map(component => JSON.stringify(component)) : [];
  
  // * We return a list, because this will get added to the existing list
  return { componentDescription: response.componentDescription, designSystemComponents: rawComponents};
}

// * Function call agent graph
export const workflow = new StateGraph(figmaConvertorStateAnnotation, ConfigurationSchema)
  // Define the two nodes we will cycle between
  .addNode("callModel", callModel)
  .addEdge("__start__", "callModel")
  .addEdge("callModel", "__end__");

// Finally, we compile it!
// This compiles it into a graph you can invoke and deploy.
export const componentContextBuilderGraph = workflow.compile({
  interruptBefore: [], // if you want to update the state before calling the tools
  interruptAfter: [],
});