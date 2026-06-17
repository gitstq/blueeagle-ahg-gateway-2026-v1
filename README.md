<div align="center">

# 🦅 蓝鹰AI网关 | BlueEagle AI Gateway

**One Gateway, All Models — 9% of Official Cost**
**一个网关，全模型通吃 — 官方价格的9%**

[![Official Site](https://img.shields.io/badge/官网-ahg.codes-blue?style=for-the-badge&logo=global)](https://ahg.codes)
[![Pricing](https://img.shields.io/badge/价格倍率-0.09x-green?style=for-the-badge)](https://ahg.codes)
[![Top-up](https://img.shields.io/badge/充值比例-1%3A1-orange?style=for-the-badge)](https://ahg.codes)
[![Native Pool](https://img.shields.io/badge/号池-100%25原生官方-purple?style=for-the-badge)](https://ahg.codes)
[![OpenAI Compatible](https://img.shields.io/badge/接口-OpenAI兼容-10AA1F?style=for-the-badge&logo=openai)](https://ahg.codes)
[![Free Trial](https://img.shields.io/badge/免费测试-注册即送-yellow?style=for-the-badge)](https://ahg.codes)

<p>
<b>全球顶尖大模型统一API网关，一站式接入所有主流AI模型</b><br>
<b>The unified API gateway for world-leading AI models</b>
</p>

<a href="https://ahg.codes">🌐 官网 Official Site</a> ·
<a href="https://ahg.codes">🔑 免费注册 Free Sign Up</a>

</div>

---

## ✨ 核心优势 | Core Advantages

| 特性 Feature | 详情 Details |
|---|---|
| 💰 **0.09x 超低倍率** | 仅为官方定价的 **9%**，GPT-4o 每百万Token低至 $0.45 |
| 💵 **1:1 充值比例** | 充 1 元人民币 = 1 美元官方额度，无汇率损失 |
| 🏦 **100% 原生官方号池** | 纯官方API账号，无掺假、无共享、无二次中转 |
| 🔄 **智能负载均衡** | 多账号自动分发 + 毫秒级故障切换，99.9% 可用性 |
| 🔌 **OpenAI 兼容** | 完全兼容 OpenAI 接口规范，**零代码迁移** |
| 🎁 **免费测试** | 注册即送测试额度，体验后付费 |
| ♾️ **额度永不过期** | 按量计费，用多少付多少，余额永久有效、不清零 |

---

## 📋 支持模型 | Supported Models

| 模型系列 Model Series | 状态 Status | 示例模型 Examples |
|---|---|---|
| **OpenAI GPT** | ✅ 已支持 | GPT-4o, GPT-4o-mini, GPT-4-Turbo, GPT-3.5-Turbo, o1, o3-mini |
| **Anthropic Claude** | ✅ 已支持 | Claude 4 Sonnet, Claude 4 Opus, Claude 3.5 Sonnet, Claude 3.5 Haiku |
| **Google Gemini** | ✅ 已支持 | Gemini 2.5 Pro, Gemini 2.5 Flash, Gemini 2.0 Flash |
| **Antigravity** | ✅ 已支持 | Antigravity 全系列 |
| **DeepSeek** | 🔜 即将支持 | DeepSeek-V3, DeepSeek-R1 |
| **通义千问 Qwen** | 🔜 即将支持 | Qwen-Max, Qwen-Plus |
| **Meta Llama** | 🔜 即将支持 | Llama 3, Llama 3.1 405B |

> 📌 持续接入更多模型，详见官网：[https://ahg.codes](https://ahg.codes)

---

## 🚀 快速开始 | Quick Start

### Base URL

```
https://ahg.codes/v1
```

### 1. cURL 示例

```bash
curl https://ahg.codes/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -d '{
    "model": "gpt-4o",
    "messages": [
      {"role": "user", "content": "Hello from BlueEagle AI Gateway!"}
    ],
    "max_tokens": 1024
  }'
```

### 2. Python 示例

```python
from openai import OpenAI

client = OpenAI(
    api_key="YOUR_API_KEY",
    base_url="https://ahg.codes/v1"
)

response = client.chat.completions.create(
    model="gpt-4o",
    messages=[
        {"role": "user", "content": "Hello from BlueEagle AI Gateway!"}
    ],
    max_tokens=1024
)

print(response.choices[0].message.content)
```

### 3. Node.js 示例

```javascript
import OpenAI from 'openai';

const client = new OpenAI({
  apiKey: 'YOUR_API_KEY',
  baseURL: 'https://ahg.codes/v1'
});

const response = await client.chat.completions.create({
  model: 'gpt-4o',
  messages: [
    { role: 'user', content: 'Hello from BlueEagle AI Gateway!' }
  ],
  max_tokens: 1024
});

console.log(response.choices[0].message.content);
```

> 💡 **只需替换 `base_url` 和 `api_key`，原有代码无需任何修改！**

---

## 💰 充值与计费 | Pricing & Billing

### 计费示例 | Pricing Example

| 模型 Model | 官方价格 Official | 蓝鹰价格 BlueEagle | 节省 Savings |
|---|---|---|---|
| GPT-4o (Input) | $5.00 / 1M tokens | **$0.45** / 1M tokens | **91%** |
| GPT-4o (Output) | $15.00 / 1M tokens | **$1.35** / 1M tokens | **91%** |
| Claude 3.5 Sonnet (Input) | $3.00 / 1M tokens | **$0.27** / 1M tokens | **91%** |
| Claude 3.5 Sonnet (Output) | $15.00 / 1M tokens | **$1.35** / 1M tokens | **91%** |
| Gemini 2.5 Pro (Input) | $2.50 / 1M tokens | **$0.225** / 1M tokens | **91%** |

### 充值说明 | Top-up Guide

- **充值比例**：1 元人民币 = 1 美元额度（1:1）
- **最低充值**：无最低限制，按需充值
- **额度有效期**：永久有效，不清零
- **计费方式**：按实际Token用量扣费，精确到小数点后6位

前往官网充值：[https://ahg.codes](https://ahg.codes)

---

## ⚔️ 竞品对比 | Comparison

| 特性 Feature | 蓝鹰AI网关 BlueEagle | 普通中转站 Typical Relay | 官方直连 Official |
|---|---|---|---|
| **价格倍率** | **0.09x** | 0.3x ~ 0.8x | 1.0x |
| **充值比例** | **1:1 (CNY:USD)** | 5:1 ~ 8:1 | 7:1+ (需外币卡) |
| **号池质量** | **100% 原生官方** | 混合/共享/掺假 | 原生官方 |
| **模型覆盖** | **GPT + Claude + Gemini +** | 部分模型 | 单一厂商 |
| **故障切换** | **毫秒级自动** | 手动/无 | 无 |
| **接口兼容** | **OpenAI 兼容** | 部分兼容 | 各自不同 |
| **额度有效期** | **永久有效** | 30天~1年 | 按月计费 |
| **免费测试** | ✅ 注册即送 | ❌ 通常无 | ✅ 有限额度 |

---

## 📁 项目文件结构 | Project Structure

```
BlueEagle-AI-Gateway/
├── README.md              # 本文件 - 项目介绍与快速开始
├── LICENSE                # MIT 开源许可证
├── examples/
│   ├── python_example.py  # Python 调用示例
│   ├── node_example.js    # Node.js 调用示例
│   └── curl_example.sh    # cURL 调用示例
└── .github/
    └── FUNDING.yml        # 赞助支持
```

---

## 📞 联系与支持 | Contact & Support

- 🌐 **官网**：[https://ahg.codes](https://ahg.codes)
- 📧 **邮箱**：support@ahg.codes
- 💬 **在线客服**：官网右下角在线客服
- 🔑 **免费注册**：[https://ahg.codes](https://ahg.codes)

---

## ⚠️ 免责声明 | Disclaimer

本项目为 **蓝鹰AI网关（BlueEagle AI Gateway）** 的宣传与文档仓库，旨在帮助开发者快速了解和使用本服务。

- 本仓库中所有代码示例均使用模拟API Key，请替换为您自己的真实Key
- 蓝鹰AI网关仅提供API中转服务，用户需遵守各AI模型提供商的使用条款
- 所有模型响应内容由各AI模型提供商生成，蓝鹰AI网关不对其内容负责
- 价格信息以官网 [https://ahg.codes](https://ahg.codes) 实时数据为准

---

<div align="center">

**⭐ 如果这个项目对你有帮助，请给一个 Star！**
**⭐ If this project helps you, please give it a Star!**

Made with ❤️ by [BlueEagle AI Gateway](https://ahg.codes)

</div>
