export default [
    {
        name: 'msgs',
        path: '/my/profile1',
        component: () => import('@/views/my/profile/my_msg.vue'),
        meta: {
            title: '我的消息',
            isNavBar: false
        }
    },
    {
        name: 'loves',
        path: '/my/profile2',
        component: () => import('@/views/my/profile/my_love.vue'),
        meta: {
            title: '我的喜欢',
            isNavBar: false
        }
    },
    {
            name: 'hist',
            path: '/my/profile3',
            component: () => import('@/views/my/profile/my_history.vue'),
            meta: {
                title: '我的历史',
                isNavBar: false
            }
        },
    {
            name: 'fk',
            path: '/my/profile4',
            component: () => import('@/views/my/profile/yijian.vue'),
            meta: {
                title: '意见反馈',
                isNavBar: false
                }
    },
    {
                name: 'gx',
                path: '/my/profile5',
                component: () => import('@/views/my/profile/update.vue'),
                meta: {
                    title: '更新',
                    isNavBar: false
                    }
        }
]
