---
layout: home

hero:
  name: "Apusic ADMQ"
  text: "企业级消息中间件套件"
  tagline: "高性能、高可靠，支持 MQTT / AMQP / JMS / Kafka 多协议消息服务"
  actions:
    - theme: brand
      text: ADMQ MQTT →
      link: /mqtt/用户手册
    - theme: alt
      text: 快速选型
      link: /#快速选型参考

features:
  - icon: 📡
    title: ADMQ MQTT
    details: 专为 IoT 物联网场景设计，完整支持 MQTT 3.1 / 3.1.1 / 5.0，单节点百万级并发连接，支持 TCP、TLS、WebSocket、QUIC 多种传输协议。
    link: /mqtt/用户手册
    linkText: 查看文档

  - icon: 🐇
    title: ADMQ RabbitMQ
    details: 企业级 AMQP 消息中间件，支持 AMQP 0-9-1、MQTT、STOMP 多协议，提供丰富的消息路由模式，适合企业应用集成和微服务解耦。
    link: /rabbitmq/用户手册
    linkText: 查看文档

  - icon: ⚡
    title: ADMQ ActiveMQ
    details: 完整支持 JMS 1.1/2.0 规范，兼容 Java EE / Jakarta EE 应用，支持 OpenWire、AMQP 1.0、STOMP、MQTT 多协议接入。
    link: /activemq/用户手册
    linkText: 查看文档

  - icon: 🌊
    title: ADMQ Kafka
    details: 高吞吐消息流平台，单节点百万级 TPS，支持消息持久化回放、分区并行消费、精确一次语义（EOS），适合大数据管道和流式计算。
    link: /kafka/用户手册
    linkText: 查看文档
---

## 快速选型参考

| 业务需求 | 推荐模块 |
|----------|----------|
| IoT 设备大量接入（万级 / 百万级连接） | **ADMQ MQTT** |
| 企业应用系统解耦、异步通信 | **ADMQ RabbitMQ** |
| Java 应用迁移、JMS 标准兼容 | **ADMQ ActiveMQ** |
| 大数据采集、日志流处理、高吞吐 | **ADMQ Kafka** |
| IoT 设备 + 企业后端混用 | **ADMQ MQTT** + **ADMQ RabbitMQ** |

## 文档导航

<div class="doc-grid">
  <div class="doc-card">
    <h3>ADMQ MQTT</h3>
    <ul>
      <li><a href="/mqtt/用户手册">用户手册</a> — 安装部署、端口、认证、集群、监控</li>
      <li><a href="/mqtt/开发集成手册">开发集成手册</a> — Java / Python / Node.js / Go / C 示例</li>
      <li><a href="/mqtt/迁移手册">迁移手册</a> — 迁移至 ADMQ MQTT</li>
    </ul>
  </div>
  <div class="doc-card">
    <h3>ADMQ RabbitMQ</h3>
    <ul>
      <li><a href="/rabbitmq/用户手册">用户手册</a> — 安装部署、队列、交换机、集群、TLS</li>
      <li><a href="/rabbitmq/开发集成手册">开发集成手册</a> — Java / Spring Boot / Python / Node.js / Go 示例</li>
      <li><a href="/rabbitmq/迁移手册">迁移手册</a> — 迁移至 ADMQ RabbitMQ</li>
      <li><a href="/rabbitmq/单机部署">单机部署</a> · <a href="/rabbitmq/集群部署">集群部署</a></li>
    </ul>
  </div>
  <div class="doc-card">
    <h3>ADMQ ActiveMQ</h3>
    <ul>
      <li><a href="/activemq/用户手册">用户手册</a> — 安装部署、队列 / Topic、持久化、集群</li>
      <li><a href="/activemq/开发集成手册">开发集成手册</a> — JMS / Spring / AMQP / STOMP 示例</li>
      <li><a href="/activemq/迁移手册">迁移手册</a> — 迁移至 ADMQ ActiveMQ</li>
      <li><a href="/activemq/单机部署">单机部署</a></li>
    </ul>
  </div>
  <div class="doc-card">
    <h3>ADMQ Kafka</h3>
    <ul>
      <li><a href="/kafka/用户手册">用户手册</a> — 安装部署、Topic 管理、集群、KRaft 模式</li>
      <li><a href="/kafka/开发集成手册">开发集成手册</a> — Java / Spring Boot / Python / Go 示例</li>
      <li><a href="/kafka/迁移手册">迁移手册</a> — 迁移至 ADMQ Kafka</li>
      <li><a href="/kafka/集群部署">集群部署</a></li>
    </ul>
  </div>
  <div class="doc-card">
    <h3>ADMQ Manager</h3>
    <ul>
      <li><a href="/console/部署手册">部署手册</a> — 管控台安装与启动</li>
      <li><a href="/console/kafka/快速部署">Kafka 快速部署</a> · <a href="/console/kafka/接入已有集群">接入集群</a> · <a href="/console/kafka/使用手册">使用手册</a></li>
      <li><a href="/console/rabbitmq/快速部署">RabbitMQ 快速部署</a> · <a href="/console/rabbitmq/接入已有集群">接入集群</a> · <a href="/console/rabbitmq/使用手册">使用手册</a></li>
    </ul>
  </div>
</div>

<style>
.doc-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
  margin-top: 1rem;
}
.doc-card h3 {
  margin-top: 0;
  color: var(--vp-c-brand-1);
  font-size: 1rem;
}
.doc-card ul {
  margin: 0;
  padding-left: 1.2rem;
}
.doc-card li {
  margin: 0.3rem 0;
  font-size: 0.9rem;
}
</style>
