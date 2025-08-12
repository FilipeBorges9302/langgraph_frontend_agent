/**
 * This file defines the tools available to the ReAct agent.
 * Tools are functions that the agent can use to interact with external systems or perform specific tasks.
 */
import { z } from "zod";
import { tool } from "@langchain/core/tools";
import { 
  DUVI_AI_CODER_FORMS_LAYER
} from "../prompts.js";

const loadPrompts = tool(
  ({ promptType }: { promptType: string }): string => {
    /**
     * Load specific prompts from the prompts.ts file based on the prompt type.
     * Available prompt types: 'forms_layer'
     */
    switch (promptType) {
      case 'forms_rules':
        return DUVI_AI_CODER_FORMS_LAYER;
      default:
        throw new Error(`Unknown prompt type: ${promptType}. Available types: forms_rules`);
    }
  },
  {
    name: "loadPrompts",
    description: "Load specific prompts rules. Available prompt types: forms_rules",
    schema: z.object({
      promptType: z.enum(['forms_rules']),
    }),
  }
);

/**
 * Export an array of all available tools
 * Add new tools to this array to make them available to the agent
 *
 * Note: You can create custom tools by implementing the Tool interface from @langchain/core/tools
 * and add them to this array.
 * See https://js.langchain.com/docs/how_to/custom_tools/#tool-function for more information.
 */
export const TOOLS = [
  loadPrompts
];
