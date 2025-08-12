import { Annotation, MessagesAnnotation, StateGraph } from "@langchain/langgraph";
import { ConfigurationSchema } from "./configuration.js";
import { codeInstructionsBuilderGraph } from "./code_instructions_builder/index.js";
import { componentContextBuilderGraph } from "./component_context_builder/index.js";
import axios from "axios";
import fs from "fs";

//* State Annotation
const StateAnnotation = Annotation.Root({
    ...MessagesAnnotation.spec,
    clarification: Annotation<string | null>,
    generatedCodeInstructions: Annotation<string>,
    figmaQueryData: Annotation<{
        fileKey: string,
        nodeId: string,
    } | null>,
    figmaRawData: Annotation<string | null>,
    componentDescription: Annotation<string | null>,
    designSystemComponents: Annotation<string>,
});

// * Code instructions warper 
const codeInstructionsBuilderGraphNode = async (parentState: typeof StateAnnotation.State) => {

    // * Transform parent state to subgraph state
    const subgraphInput = { 
        clarification: null,
        designSystemComponents: parentState.designSystemComponents,
        componentDescription: parentState.componentDescription,
        messages: parentState.messages,
    };
 
    // * Run the subgraph
    const subgraphOutput = await codeInstructionsBuilderGraph.invoke(subgraphInput);
  
    // * Pass data to the parent graph
    return {
        // * Pass the clarification to the parent graph
        clarification: subgraphOutput.clarification,
        // * Get the last message.  
        generatedCodeInstructions: subgraphOutput.messages[subgraphOutput.messages.length - 1].content,
        // * pass the figma query data to the parent graph
        messages: subgraphOutput.messages,
    };
};

// * Figma Convertor Graph Node
const componentContextBuilderGraphNode = async (state: typeof StateAnnotation.State) => {

    const subgraphInput = { 
        messages: state.messages,
        figmaRawData: state.figmaRawData || null,
     };
    const subgraphOutput = await componentContextBuilderGraph.invoke(subgraphInput);

    return {
        componentDescription: subgraphOutput.componentDescription,
        designSystemComponents: subgraphOutput.designSystemComponents,
    };
}

// * Conditional edge for figma query type
const hasFigmaQueryType = async (state: typeof StateAnnotation.State) => {
    const { fileKey, nodeId } = !state.figmaQueryData ? { fileKey: "", nodeId: "" } : state.figmaQueryData;
    const endpoint = `https://api.figma.com/v1/files/${fileKey}/nodes?ids=${nodeId}&depth=1`;

    const headers = {
        "X-Figma-Token": "figd_2PhTtvz20ny6WOq2RfNNUUxKKcDLQZOYJzUhrHY-",
        "Accept": "application/json"
    };

    try {
        const response = await axios.get(endpoint, { headers });
        
        // Figma's node data is nested, let's extract only the essentials:
        const node = response.data.nodes?.[nodeId?.replace("-", ":")].document;

        //* Save this to a file just to debug
        fs.writeFileSync("node.json", JSON.stringify(node, null, 2));

        console.log("node", node);

        if (!node) {
            return { error: "Node not found" };
        }

        // Select only the properties you want to keep
        const cleanedData = {
            id: node.id,
            name: node.name,
            type: node.type,
            description: node.description || ""
        };

        return JSON.stringify(cleanedData);
    } catch (error) {
        console.error("Error fetching Figma node:", error);
        throw error;
    }
}

// * Figma data fetcher node
const figmaDataFetcherNode = async (state: typeof StateAnnotation.State) => {

    try {
        const figmaData = await hasFigmaQueryType(state);
        return { figmaRawData: JSON.stringify(figmaData) };
    } catch (error) {
        return {
            figmaRawData: null,
        };
    }
};

// * Simplified conditional edge for figma 
const hasFigma = async (state: typeof StateAnnotation.State) => {
    if (state.figmaQueryData && Object.keys(state.figmaQueryData).length > 0) {
        console.log("figmaQueryData", state.figmaQueryData);
        return "figmaDataFetcher";
    }
    return "componentContextBuilderGraphNode";
}

// * Function call agent graph
export const workflow = new StateGraph(StateAnnotation, ConfigurationSchema)
  // * Figma data fetcher node
  .addNode("figmaDataFetcher", figmaDataFetcherNode)
  // * Figma Convertor Graph Node
  .addNode("componentContextBuilderGraphNode", componentContextBuilderGraphNode)
  // * Code Instructions Builder Graph Node
  .addNode("codeInstructionBuilder", codeInstructionsBuilderGraphNode)
  // * Conditional edge for figma 
  .addConditionalEdges("__start__", hasFigma)
  .addEdge("figmaDataFetcher", "componentContextBuilderGraphNode")
  .addEdge("componentContextBuilderGraphNode", "codeInstructionBuilder")
  .addEdge("codeInstructionBuilder", "__end__")

export const graph = workflow.compile({
// Uncomment below to run programmatically.
// checkpointer: new MemorySaver(),
interruptBefore: [],
});