import { RunnableConfig } from "@langchain/core/runnables";
import { Annotation, MessagesAnnotation, StateGraph } from "@langchain/langgraph";
import { ToolNode } from "@langchain/langgraph/prebuilt";
import { ConfigurationSchema, ensureConfiguration } from "./configuration.js";
import { TOOLS } from "./tools.js";
import { AIMessage } from "@langchain/core/messages";
import { DESIGN_SYSTEM_RELATED_COMPONENTS } from "../prompts.js";
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";

// * State Annotation
export const codeInstructionsBuilderStateAnnotation = Annotation.Root({
  ...MessagesAnnotation.spec,
  clarification: Annotation<string | null>,
  designSystemComponents: Annotation<string>,
  componentDescription: Annotation<string | null>,
});

// *  Define the function that calls the model
async function callModel(
  state: typeof codeInstructionsBuilderStateAnnotation.State,
  config: RunnableConfig,
): Promise<typeof MessagesAnnotation.Update> {
  
  /** Call the LLM powering our agent. **/
  const configuration = ensureConfiguration(config);

  // * Feel free to customize the prompt, model, and other logic!
  //const model = (await loadChatModel(configuration.model)).bindTools(TOOLS);
  const model =  new ChatGoogleGenerativeAI({
    model: configuration.model,
    temperature: 0.1,
  }).bindTools(TOOLS)

  // * Replace the design system components with the design system components from the state in the prompt
  let designSystemComponents = ""
  if (state.designSystemComponents) {
    designSystemComponents = DESIGN_SYSTEM_RELATED_COMPONENTS.replace(
      "{designSystemComponents}",
      state.designSystemComponents,
    );
  }

  const systemPrompt = configuration.systemPromptTemplate.replace(
    "{DESIGN_SYSTEM_RELATED_COMPONENTS}",
    designSystemComponents,
  ).replace(
    "{COMPONENT_DESCRIPTION}",
    state.componentDescription || "",
  )


  // * Call the model
  const response = await model.invoke([
    {
      role: "system",
      content: systemPrompt,
    },
    ...state.messages,
  ]);

  
  // * We return a list, because this will get added to the existing list
  return { messages: [response] };
}

// * Route the model output
export function routeModelOutput(state: typeof codeInstructionsBuilderStateAnnotation.State): string {
  const messages = state.messages;
  const lastMessage = messages[messages.length - 1];
  // If the LLM is invoking tools, route there.
  if ((lastMessage as AIMessage)?.tool_calls?.length) {
    return "tools";
  }
  // Otherwise end the graph.
  else {
    return "__end__";
  }
}

// * Function call agent graph
export const workflow = new StateGraph(codeInstructionsBuilderStateAnnotation, ConfigurationSchema)
  // Define the two nodes we will cycle between
  .addNode("callModel", callModel)
  .addNode("tools", new ToolNode(TOOLS))
  //.addNode("clarification", clarification)
  // Set the entrypoint as `callModel`
  // This means that this node is the first one called
  .addEdge("__start__", "callModel")
  .addConditionalEdges(
    // First, we define the edges' source node. We use `callModel`.
    // This means these are the edges taken after the `callModel` node is called.
    "callModel",
    // Next, we pass in the function that will determine the sink node(s), which
    // will be called after the source node is called.
    routeModelOutput,
  )
  // This means that after `tools` is called, `callModel` node is called next.
  .addEdge("tools", "callModel");

// Finally, we compile it!
// This compiles it into a graph you can invoke and deploy.
export const codeInstructionsBuilderGraph = workflow.compile({
  interruptBefore: [], // if you want to update the state before calling the tools
  interruptAfter: [],
});