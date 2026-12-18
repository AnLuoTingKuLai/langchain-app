/**
 * 文本解析页路由。新增 demo 时在 modules 下再加一个模块文件。
 */
import type { AppRouteRecordRaw } from '@/router/types';

import { LAYOUT_MAIN } from '@/router/config';

const LITERARY_ANALYSIS_ROUTER: AppRouteRecordRaw[] = [
  {
    path: '/literaryAnalysis',
    name: 'literaryAnalysis',
    component: LAYOUT_MAIN,
    // 菜单点的是模块名。不重定向时只会匹配布局，右侧子页面不会渲染
    redirect: {
      name: 'literaryAnalysisIndex'
    },
    meta: {
      title: '文本解析',
      order: 2
    },
    children: [
      {
        path: '',
        name: 'literaryAnalysisIndex',
        component: () => import('@/views/literaryAnalysis/index.vue'),
        meta: {
          title: '文本解析'
        }
      }
    ]
  }
];

export default LITERARY_ANALYSIS_ROUTER;
