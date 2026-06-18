import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Apusic ADMQ 文档',
  description: 'Apusic 分布式消息队列企业级文档中心',
  lang: 'zh-CN',
  cleanUrls: true,

  head: [
    ['meta', { name: 'theme-color', content: '#1a6fbf' }],
  ],

  themeConfig: {
    siteTitle: 'ADMQ 文档',

    nav: [
      { text: '首页', link: '/' },
      {
        text: '产品文档',
        items: [
          { text: 'ADMQ MQTT', link: '/mqtt/用户手册' },
          { text: 'ADMQ RabbitMQ', link: '/rabbitmq/用户手册' },
          { text: 'ADMQ ActiveMQ', link: '/activemq/用户手册' },
          { text: 'ADMQ Kafka', link: '/kafka/用户手册' },
          { text: 'ADMQ Manager', link: '/console/部署手册' },
        ]
      },
    ],

    sidebar: {
      '/mqtt/': [
        {
          text: 'ADMQ MQTT',
          items: [
            { text: '用户手册', link: '/mqtt/用户手册' },
            { text: '开发集成手册', link: '/mqtt/开发集成手册' },
            { text: '迁移手册', link: '/mqtt/迁移手册' },
          ]
        }
      ],
      '/rabbitmq/': [
        {
          text: 'ADMQ RabbitMQ',
          items: [
            { text: '用户手册', link: '/rabbitmq/用户手册' },
            { text: '开发集成手册', link: '/rabbitmq/开发集成手册' },
            { text: '迁移手册', link: '/rabbitmq/迁移手册' },
            { text: '单机部署', link: '/rabbitmq/单机部署' },
            { text: '集群部署', link: '/rabbitmq/集群部署' },
          ]
        }
      ],
      '/activemq/': [
        {
          text: 'ADMQ ActiveMQ',
          items: [
            { text: '用户手册', link: '/activemq/用户手册' },
            { text: '开发集成手册', link: '/activemq/开发集成手册' },
            { text: '迁移手册', link: '/activemq/迁移手册' },
            { text: '单机部署', link: '/activemq/单机部署' },
          ]
        }
      ],
      '/kafka/': [
        {
          text: 'ADMQ Kafka',
          items: [
            { text: '用户手册', link: '/kafka/用户手册' },
            { text: '开发集成手册', link: '/kafka/开发集成手册' },
            { text: '迁移手册', link: '/kafka/迁移手册' },
            { text: '集群部署', link: '/kafka/集群部署' },
          ]
        }
      ],
      '/console/': [
        {
          text: 'ADMQ Manager',
          items: [
            { text: '部署手册', link: '/console/部署手册' },
          ]
        },
        {
          text: 'Kafka 管理',
          items: [
            { text: '快速部署', link: '/console/kafka/快速部署' },
            { text: '接入已有集群', link: '/console/kafka/接入已有集群' },
            { text: '使用手册', link: '/console/kafka/使用手册' },
          ]
        },
        {
          text: 'RabbitMQ 管理',
          items: [
            { text: '快速部署', link: '/console/rabbitmq/快速部署' },
            { text: '接入已有集群', link: '/console/rabbitmq/接入已有集群' },
            { text: '使用手册', link: '/console/rabbitmq/使用手册' },
          ]
        },
      ],
    },

    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: '搜索文档', buttonAriaLabel: '搜索文档' },
          modal: {
            noResultsText: '未找到相关结果',
            resetButtonTitle: '清除',
            footer: { selectText: '选择', navigateText: '切换', closeText: '关闭' }
          }
        }
      }
    },

    outline: {
      level: [2, 3],
      label: '本页目录'
    },

    docFooter: {
      prev: '上一篇',
      next: '下一篇'
    },

    darkModeSwitchLabel: '外观',
    sidebarMenuLabel: '菜单',
    returnToTopLabel: '回到顶部',

    footer: {
      message: '金蝶天燕（Apusic）企业级消息中间件套件',
      copyright: 'Copyright © 2026 Apusic. All rights reserved.'
    },
  },

  markdown: {
    lineNumbers: true,
    theme: { light: 'github-light', dark: 'github-dark' },
  }
})
