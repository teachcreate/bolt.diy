import type { ToolSet } from 'ai';
import { generateId } from 'ai';
import { MCPService } from '~/lib/services/mcpService';
import { createScopedLogger } from '~/utils/logger';
import { tools as marketplaceTools } from '~/teachcreate/mocks/tools';

type UnifiedToolKind = 'mcp' | 'marketplace' | 'builtin';

export type UnifiedTool = {
  id: string;
  name: string;
  description?: string;
  kind: UnifiedToolKind;
  executable: boolean;
  icon?: string;
  metadata?: Record<string, unknown>;
};

const logger = createScopedLogger('ToolsService');

export class ToolsService {
  private static _instance: ToolsService;

  static getInstance(): ToolsService {
    if (!ToolsService._instance) {
      ToolsService._instance = new ToolsService();
    }

    return ToolsService._instance;
  }

  getAllTools(): UnifiedTool[] {
    const mcpService = MCPService.getInstance();

    const mcpTools: UnifiedTool[] = Object.entries(mcpService.toolsWithoutExecute || {}).map(([toolName, toolDef]) => ({
      id: `mcp:${toolName}`,
      name: toolName,
      description: toolDef.description,
      kind: 'mcp',
      executable: true,
    }));

    const marketplace: UnifiedTool[] = (marketplaceTools || []).map((t) => ({
      id: `marketplace:${t.id}`,
      name: t.title,
      description: `${t.creator.name} • ${t.reviews} reviews • ${t.rating.toFixed(1)}★`,
      kind: 'marketplace',
      executable: false,
      icon: undefined,
      metadata: {
        price: t.price,
        image: t.image,
        creator: t.creator,
      },
    }));

    return [...mcpTools, ...marketplace];
  }

  getToolById(id: string): UnifiedTool | undefined {
    return this.getAllTools().find((t) => t.id === id);
  }

  async executeTool(id: string, args: Record<string, unknown> = {}): Promise<unknown> {
    const [kind, rawName] = id.split(':');

    if (kind === 'mcp') {
      const mcpService = MCPService.getInstance();
      const toolSet: ToolSet = mcpService.tools as ToolSet;
      const tool = toolSet[rawName];

      if (!tool || typeof tool.execute !== 'function') {
        throw new Error(`MCP tool not found or not executable: ${rawName}`);
      }

      try {
        return await tool.execute(args, { messages: [], toolCallId: generateId() });
      } catch (error) {
        logger.error(`Error executing MCP tool ${rawName}:`, error);
        throw error;
      }
    }

    if (kind === 'marketplace') {
      throw new Error('Marketplace tools are not executable via API. Launch via UI.');
    }

    throw new Error(`Unsupported tool kind: ${kind}`);
  }
}
