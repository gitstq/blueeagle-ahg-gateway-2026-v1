#!/bin/bash
# ============================================
# BlueEagle AI Gateway - cURL 调用示例
# 蓝鹰AI网关 cURL Example
#
# 官网 Website: https://ahg.codes
# ============================================

# ============ 配置 Configuration ============
API_KEY="YOUR_API_KEY"  # 替换为你的API Key | Replace with your API key
BASE_URL="https://ahg.codes/v1"

echo "🦅 BlueEagle AI Gateway - cURL Examples"
echo "=========================================="

# ============ 示例1：GPT-4o 聊天 ============
echo ""
echo "📝 Example 1: GPT-4o Chat Completion"
echo "--------------------------------------"
curl -s "${BASE_URL}/chat/completions" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${API_KEY}" \
  -d '{
    "model": "gpt-4o",
    "messages": [
      {"role": "system", "content": "You are a helpful assistant."},
      {"role": "user", "content": "What is BlueEagle AI Gateway?"}
    ],
    "max_tokens": 1024
  }' | python3 -m json.tool 2>/dev/null || echo "(Please install jq or python3 for pretty output)"

# ============ 示例2：Claude 3.5 Sonnet 聊天 ============
echo ""
echo "📝 Example 2: Claude 3.5 Sonnet Chat Completion"
echo "----------------------------------------------"
curl -s "${BASE_URL}/chat/completions" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${API_KEY}" \
  -d '{
    "model": "claude-3-5-sonnet-20241022",
    "messages": [
      {"role": "user", "content": "用中文介绍一下蓝鹰AI网关"}
    ],
    "max_tokens": 1024
  }' | python3 -m json.tool 2>/dev/null || echo "(Please install jq or python3 for pretty output)"

# ============ 示例3：Gemini 2.5 Pro 聊天 ============
echo ""
echo "📝 Example 3: Gemini 2.5 Pro Chat Completion"
echo "-----------------------------------------------"
curl -s "${BASE_URL}/chat/completions" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${API_KEY}" \
  -d '{
    "model": "gemini-2.5-pro",
    "messages": [
      {"role": "user", "content": "Explain quantum computing simply."}
    ],
    "max_tokens": 512
  }' | python3 -m json.tool 2>/dev/null || echo "(Please install jq or python3 for pretty output)"

# ============ 示例4：列出可用模型 ============
echo ""
echo "📝 Example 4: List Available Models"
echo "-------------------------------------"
curl -s "${BASE_URL}/models" \
  -H "Authorization: Bearer ${API_KEY}" | python3 -m json.tool 2>/dev/null || echo "(Please install jq or python3 for pretty output)"

echo ""
echo "✅ Done! Visit https://ahg.codes for more info."
