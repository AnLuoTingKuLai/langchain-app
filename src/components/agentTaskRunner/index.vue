<template>
  <!-- Agent 任务执行面板：说明 + 任务输入 + AI 返回与格式化结果 -->
  <div class="agentTaskRunner">
    <!-- 说明：展示当前页面对应的 Nest 接口与补充提示 -->
    <a-typography-paragraph
      type="secondary"
      class="agentTaskRunner__desc"
    >
      调用 Nest 接口
      <code>{{ props.endpoint }}</code>
      。{{ props.description }}
    </a-typography-paragraph>

    <!-- 表单：任务文案输入与提交 -->
    <a-card
      :bordered="true"
      class="agentTaskRunner__card"
    >
      <a-form
        :model="formModel"
        layout="vertical"
      >
        <!-- 用户任务：默认填入该页示例，可改成任意文案后提交 -->
        <a-form-item
          label="任务"
          field="content"
        >
          <a-textarea
            v-model="formModel.content"
            :auto-size="{ minRows: 8, maxRows: 16 }"
            :disabled="loading"
            allow-clear
          />
        </a-form-item>

        <!-- 提交：loading 或文案为空时禁用 -->
        <a-form-item>
          <a-button
            type="primary"
            :loading="loading"
            :disabled="!formModel.content.trim()"
            @click="onSubmit"
          >
            {{ loading ? '运行中…' : '运行' }}
          </a-button>
        </a-form-item>
      </a-form>
    </a-card>

    <!-- 错误提示：接口失败或网络错误 -->
    <a-alert
      v-if="error"
      class="agentTaskRunner__error"
      type="error"
      :title="error"
      closable
      @close="error = ''"
    />

    <!-- 结果区：左 AI 返回 Markdown，右格式化数据 -->
    <div
      v-if="showResultArea"
      class="agentTaskRunner__results"
    >
      <!-- AI 返回：markdown 字段转 HTML 展示（来源为后端 agent，非任意用户 HTML） -->
      <a-card
        class="agentTaskRunner__result"
        title="AI 返回"
        :bordered="true"
      >
        <!-- eslint-disable vue/no-v-html -->
        <div
          v-if="agentOutputHtml"
          class="agentTaskRunner__resultBody"
          v-html="agentOutputHtml"
        />
        <!-- eslint-enable vue/no-v-html -->

        <!-- 尚无正文的加载态：等待响应 -->
        <span
          v-else-if="loading"
          class="agentTaskRunner__cursor"
        >|</span>
      </a-card>

      <!-- 格式化数据：接口产出的结构化对象（JSON） -->
      <a-card
        class="agentTaskRunner__result"
        title="格式化数据"
        :bordered="true"
      >
        <pre
          v-if="structuredJson"
          class="agentTaskRunner__jsonBody"
        >{{ structuredJson }}</pre>

        <!-- 尚无结构化结果的加载态 -->
        <span
          v-else-if="loading"
          class="agentTaskRunner__cursor"
        >|</span>

        <!-- 无 structuredResponse：仅有自由文本回退时 -->
        <a-typography-text
          v-else
          type="secondary"
        >
          无结构化回复
        </a-typography-text>
      </a-card>
    </div>
  </div>
</template>

<script setup lang="ts">
/**
 * 通用 Agent 任务执行面板：承载单任务输入、触发请求，以及 AI 返回（Markdown → HTML）与格式化 JSON 双栏展示。
 * 对外通过 props 接收任务说明、默认文案与提交函数；内部管理请求状态、错误提示与结果渲染。
 */
import type { AiAgentResult, AiAgentStructuredResponse } from '@/api/types/aiApi';

import { marked } from 'marked';
import { computed, reactive, ref } from 'vue';

// ====== Props / Emits ======

interface AgentTaskRunnerProps {
  /** 任务名称，用于控制台日志标识 */
  taskName: string
  /** 后端接口路径，展示在顶部说明中 */
  endpoint: string
  /** 接口路径后的补充说明文案 */
  description: string
  /** 输入框默认填入的任务文案 */
  defaultContent: string
  /** 调用后端 Agent 接口的提交函数 */
  submitTask: (params: { content: string }) => Promise<AiAgentResult>
}

const props = defineProps<AgentTaskRunnerProps>();

// ====== 常量 / 配置 ======

/** marked：换行转 <br>，同步解析便于直接放进 computed */
marked.setOptions({ breaks: true, gfm: true });

// ====== 状态 ======

/** Arco Form model：发给接口的用户任务文案 */
const formModel = reactive({
  content: props.defaultContent
});
/** 接口产出的结构化对象；未产出时为 null */
const structuredResponse = ref<AiAgentStructuredResponse | null>(null);
/** AI 面向用户的 Markdown 原文 */
const agentOutput = ref('');
/** 请求进行中，阻止重复提交并禁用输入 */
const loading = ref(false);
/** 接口失败或网络错误文案，驱动错误提示条展示 */
const error = ref('');

/** 有结果或加载中时展示结果区 */
const showResultArea = computed(() => {
  return Boolean(
    structuredResponse.value ||
    agentOutput.value ||
    loading.value
  );
});

/** 结构化对象格式化为可读 JSON；无对象时为空串 */
const structuredJson = computed(() => {
  if (!structuredResponse.value) {
    return '';
  }

  return JSON.stringify(structuredResponse.value, null, 2);
});

/** 将 Markdown 转成可 v-html 的 HTML；空串时不渲染正文容器 */
const agentOutputHtml = computed(() => {
  const markdown = agentOutput.value.trim();
  if (!markdown) {
    return '';
  }

  // marked.parse 在 async:false 时返回 string
  return marked.parse(markdown, { async: false }) as string;
});

// ====== 事件处理 ======

/**
 * 提交当前任务文案并调用外部传入的 Agent 接口，写入结构化数据与 AI Markdown。
 */
async function onSubmit () {
  const content = formModel.content.trim();
  if (!content || loading.value) return;

  // 开启加载态并清空上一次结果与错误，避免新旧响应混淆
  loading.value = true;
  error.value = '';
  structuredResponse.value = null;
  agentOutput.value = '';

  console.log(`[ai] ${props.taskName}提交`, {
    contentLength: content.length
  });

  try {
    const result = await props.submitTask({ content });

    console.log(`[ai] ${props.taskName}完成`, {
      kind: result.structuredResponse?.kind ?? null,
      outputLength: result.agentOutput.length
    });
    structuredResponse.value = result.structuredResponse;
    agentOutput.value = result.agentOutput;
  } catch (err) {
    const caught = err as Error;
    console.log(`[ai] ${props.taskName}失败`, { message: caught.message });
    error.value = caught.message || '运行失败';
  } finally {
    loading.value = false;
  }
}
</script>

<style scoped lang="less">
.agentTaskRunner {
  .agentTaskRunner__desc {
    margin-bottom: 16px;
  }

  .agentTaskRunner__card {
    margin-bottom: 16px;
  }

  .agentTaskRunner__error {
    margin-bottom: 16px;
  }

  .agentTaskRunner__results {
    display: flex;
    flex-direction: row;
    align-items: stretch;
    gap: 16px;

    @media (max-width: 768px) {
      flex-direction: column;
    }
  }

  .agentTaskRunner__result {
    flex: 1;
    min-width: 0;
    margin-top: 0;
  }

  .agentTaskRunner__jsonBody {
    margin: 0;
    padding: 12px;
    overflow-x: auto;
    border-radius: 4px;
    background: var(--color-fill-2);
    font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
    font-size: 13px;
    line-height: 1.5;
    white-space: pre-wrap;
    word-break: break-word;
    color: var(--color-text-1);
  }

  .agentTaskRunner__resultBody {
    margin: 0;
    word-break: break-word;
    font-size: 14px;
    line-height: 1.6;
    color: var(--color-text-1);

    :deep(h1),
    :deep(h2),
    :deep(h3),
    :deep(h4) {
      margin: 12px 0 8px;
      font-weight: 600;
      line-height: 1.4;
      color: var(--color-text-1);
    }

    :deep(h1) {
      font-size: 20px;
    }

    :deep(h2) {
      font-size: 18px;
    }

    :deep(h3),
    :deep(h4) {
      font-size: 16px;
    }

    :deep(p) {
      margin: 0 0 8px;
    }

    :deep(ul),
    :deep(ol) {
      margin: 0 0 8px;
      padding-left: 1.5em;
    }

    :deep(li) {
      margin: 4px 0;
    }

    :deep(pre) {
      margin: 8px 0;
      padding: 12px;
      overflow-x: auto;
      border-radius: 4px;
      background: var(--color-fill-2);
      font-size: 13px;
      line-height: 1.5;
    }

    :deep(code) {
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
    }

    :deep(p code),
    :deep(li code) {
      padding: 1px 4px;
      border-radius: 3px;
      background: var(--color-fill-2);
      font-size: 0.92em;
    }

    :deep(pre code) {
      padding: 0;
      background: transparent;
    }
  }

  .agentTaskRunner__cursor {
    animation: blink 1s step-end infinite;
    color: rgb(var(--primary-6));
  }
}

@keyframes blink {
  50% {
    opacity: 0;
  }
}
</style>
