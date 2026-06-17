/**
 * BlueEagle AI Gateway - Node.js 调用示例
 * 蓝鹰AI网关 Node.js Example
 *
 * 支持模型：GPT-4o, Claude 4 Sonnet, Gemini 2.5 Pro 等
 * Supported Models: GPT-4o, Claude 4 Sonnet, Gemini 2.5 Pro, etc.
 *
 * 官网 Website: https://ahg.codes
 */

import OpenAI from 'openai';

// ============ 配置 Configuration ============
const API_KEY = 'YOUR_API_KEY'; // 替换为你的API Key | Replace with your API key
const BASE_URL = 'https://ahg.codes/v1';

// ============ 初始化客户端 Initialize Client ============
const client = new OpenAI({
  apiKey: API_KEY,
  baseURL: BASE_URL,
});

// ============ 聊天补全 Chat Completion ============
async function chatCompletion(model = 'gpt-4o', message = 'Hello!') {
  const response = await client.chat.completions.create({
    model,
    messages: [
      { role: 'system', content: 'You are a helpful assistant.' },
      { role: 'user', content: message },
    ],
    max_tokens: 1024,
    temperature: 0.7,
  });
  return response.choices[0].message.content;
}

// ============ 流式输出 Streaming ============
async function streamingChat(model = 'gpt-4o', message = 'Tell me a short story.') {
  const stream = await client.chat.completions.create({
    model,
    messages: [{ role: 'user', content: message }],
    max_tokens: 512,
    stream: true,
  });

  process.stdout.write(`\n[${model}] Streaming response:\n`);
  for await (const chunk of stream) {
    const content = chunk.choices[0]?.delta?.content;
    if (content) {
      process.stdout.write(content);
    }
  }
  process.stdout.write('\n');
}

// ============ 列出模型 List Models ============
async function listModels() {
  const models = await client.models.list();
  for (const model of models.data) {
    console.log(`  - ${model.id}`);
  }
}

// ============ 主函数 Main ============
async function main() {
  console.log('='.repeat(50));
  console.log('🦅 BlueEagle AI Gateway - Node.js Example');
  console.log('='.repeat(50));

  // 示例1：GPT-4o 对话
  console.log('\n📝 Example 1: GPT-4o Chat');
  const reply1 = await chatCompletion('gpt-4o', 'What is BlueEagle AI Gateway?');
  console.log(reply1);

  // 示例2：Claude 对话
  console.log('\n📝 Example 2: Claude 3.5 Sonnet Chat');
  const reply2 = await chatCompletion('claude-3-5-sonnet-20241022', '用中文介绍一下蓝鹰AI网关');
  console.log(reply2);

  // 示例3：流式输出
  console.log('\n📝 Example 3: Streaming');
  await streamingChat('gpt-4o', 'Explain quantum computing in one sentence.');

  // 示例4：列出模型
  console.log('\n📝 Example 4: Available Models');
  await listModels();

  console.log('\n✅ Done! Visit https://ahg.codes for more info.');
}

main().catch(console.error);
