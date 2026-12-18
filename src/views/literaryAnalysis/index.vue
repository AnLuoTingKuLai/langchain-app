<template>
  <!-- 文本解析页：输入文本/URL 任务并调用 /ai/literary-analysis -->
  <AgentTaskRunner
    task-name="文本解析"
    endpoint="/ai/literary-analysis"
    description="缺路径或 URL 时由后端追问。"
    :default-content="LITERARY_EXAMPLE_CONTENT"
    :submit-task="postAiLiteraryAnalysis"
  />
</template>

<script setup lang="ts">
/**
 * 文本解析页：复用 AgentTaskRunner，固定调用 Nest /ai/literary-analysis 接口。
 */
import { postAiLiteraryAnalysis } from '@/api/modules/aiApi';
import AgentTaskRunner from '@/components/agentTaskRunner/index.vue';

// ====== 常量 / 配置 ======

/**
 * 文本解析默认示例：打 /ai/literary-analysis。
 * 文本由 Nest public 静态托管，只开后端也能拉到。
 */
const LITERARY_EXAMPLE_CONTENT = `Nest 服务 public 目录有一份《The Great Gatsby》节选纯文本。
URL: http://localhost:3388/great-gatsby-excerpt.txt

请用工具拉取该文件后，简洁回答（只答这三点，不要展开过程）：

1) 文件中有多少行包含子串 \`Gatsby\`（按行计数，同一行多次出现只计 1；按换行切分）。
2) 第一个包含 \`Daisy\` 的行号（从 1 起）；若没有则写「未找到」。
3) 用两句中性语言写概要。

以工具返回的文本为完整依据直接计数；不要编造未出现的内容。`;
</script>
