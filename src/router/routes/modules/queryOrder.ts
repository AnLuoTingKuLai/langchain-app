/**
 * 订单查询页路由。新增 demo 时在 modules 下再加一个模块文件。
 */
import type { AppRouteRecordRaw } from '@/router/types';

import { LAYOUT_MAIN } from '@/router/config';

const QUERY_ORDER_ROUTER: AppRouteRecordRaw[] = [
  {
    path: '/queryOrder',
    name: 'queryOrder',
    component: LAYOUT_MAIN,
    // 菜单点的是模块名。不重定向时只会匹配布局，右侧子页面不会渲染
    redirect: {
      name: 'queryOrderIndex'
    },
    meta: {
      title: '订单查询',
      order: 3
    },
    children: [
      {
        path: '',
        name: 'queryOrderIndex',
        component: () => import('@/views/queryOrder/index.vue'),
        meta: {
          title: '订单查询'
        }
      }
    ]
  }
];

export default QUERY_ORDER_ROUTER;
