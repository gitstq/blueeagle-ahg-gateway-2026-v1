"""
BlueEagle AI Gateway - Python 调用示例
蓝鹰AI网关 Python Example

支持模型：GPT-4o, Claude 4 Sonnet, Gemini 2.5 Pro 等
Supported Models: GPT-4o, Claude 4 Sonnet, Gemini 2.5 Pro, etc.

官网 Website: https://ahg.codes
"""

from openai import OpenAI

# ============ 配置 Configuration ============
API_KEY = "YOUR_API_KEY"  # 替换为你的API Key | Replace with your API key
BASE_URL = "https://ahg.codes/v1"

# ============ 初始化客户端 Initialize Client ============
client = OpenAI(
    api_key=API_KEY,
    base_url=BASE_URL,
)


def chat_completion(model: str = "gpt-4o", message: str = "Hello!") -> str:
    """发送聊天请求 | Send chat completion request"""
    response = client.chat.completions.create(
        model=model,
        messages=[
            {"role": "system", "content": "You are a helpful assistant."},
            {"role": "user", "content": message},
        ],
        max_tokens=1024,
        temperature=0.7,
    )
    return response.choices[0].message.content


def list_models():
    """列出所有可用模型 | List all available models"""
    models = client.models.list()
    for model in models.data:
        print(f"  - {model.id}")


def streaming_chat(model: str = "gpt-4o", message: str = "Tell me a short story."):
    """流式输出示例 | Streaming example"""
    stream = client.chat.completions.create(
        model=model,
        messages=[{"role": "user", "content": message}],
        max_tokens=512,
        stream=True,
    )
    print(f"\n[{model}] Streaming response:")
    for chunk in stream:
        if chunk.choices[0].delta.content:
            print(chunk.choices[0].delta.content, end="", flush=True)
    print("\n")


if __name__ == "__main__":
    print("=" * 50)
    print("🦅 BlueEagle AI Gateway - Python Example")
    print("=" * 50)

    # 示例1：GPT-4o 对话
    print("\n📝 Example 1: GPT-4o Chat")
    print(chat_completion("gpt-4o", "What is BlueEagle AI Gateway?"))

    # 示例2：Claude 对话
    print("\n📝 Example 2: Claude 3.5 Sonnet Chat")
    print(chat_completion("claude-3-5-sonnet-20241022", "用中文介绍一下蓝鹰AI网关"))

    # 示例3：流式输出
    print("\n📝 Example 3: Streaming")
    streaming_chat("gpt-4o", "Explain quantum computing in one sentence.")

    # 示例4：列出模型
    print("\n📝 Example 4: Available Models")
    list_models()

    print("\n✅ Done! Visit https://ahg.codes for more info.")
