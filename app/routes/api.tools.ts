import { json, type ActionFunctionArgs, type LoaderFunctionArgs } from '@remix-run/cloudflare';
import { ToolsService } from '~/lib/services/toolsService';

export async function loader(_args: LoaderFunctionArgs) {
  const tools = ToolsService.getInstance().getAllTools();
  return json({ tools });
}

export async function action({ request }: ActionFunctionArgs) {
  const toolsService = ToolsService.getInstance();
  const { id, args } = (await request.json()) as { id?: string; args?: Record<string, unknown> };

  if (!id) {
    return json({ error: 'Missing tool id' }, { status: 400 });
  }

  try {
    const result = await toolsService.executeTool(id, args || {});
    return json({ result });
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    return json({ error: message }, { status: 500 });
  }
}
