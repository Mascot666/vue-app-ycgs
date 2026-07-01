export default [
    {
        name: 'msg',
        path: '/msg',
        component: () => import('@/views/home/index.vue'),
        meta: {
            title: '主页',
            icon: 'home-o'
        }
    },
    {
        name: 'work',
        path: '/work',
        component: () => import('@/views/work/index.vue'),
        meta: {
            title: '工作台',
            icon: 'apps-o',
            // isNavBar: false
        }
    },
    {
        name: 'permission',
        path: '/permission',
        component: () => import('@/views/talk/index.vue'),
        meta: {
            title: '论坛',
            icon: 'browsing-history-o',
            // isNavBar: false
        }
    },
    {
        name: 'my',
        path: '/my',
        component: () => import('@/views/my/index.vue'),
        meta: {
            title: '我的',
            icon: 'contact'
        }
    }
]
