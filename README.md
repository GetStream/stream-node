# Stream SDK for Node.js

<img src=".readme-assets/Github-Graphic-JS.jpg" alt="Stream Video for Javascript Header image" style="box-shadow: 0 3px 10px rgb(0 0 0 / 0.2); border-radius: 1rem" />

## **Quick Links**

- [Register](https://getstream.io/chat/trial/) to get an API key for Stream
- [Docs](https://getstream.io/video/docs/api/)

## Current version

**0.9** is the current version of `@stream-io/node-sdk`. Until 1.0, a minor release can contain breaking changes. The latest release is on the [releases page](https://github.com/GetStream/stream-node/releases). Docs: [Chat](https://getstream.io/chat/docs/node/), [Video](https://getstream.io/video/docs/api/), [Feeds](https://getstream.io/activity-feeds/docs/node/) and [Moderation](https://getstream.io/moderation/docs/node/).

## Build with AI coding agents

Stream's [agent skills](https://getstream.io/agent-skills/docs/installation/) give AI coding agents such as Claude Code, Cursor and Codex current knowledge of Stream's SDKs and docs. Install the Stream CLI and the skills:

```bash
curl -fsSL https://getstream.io/cli.sh | bash
getstream init
```

Then ask the `/stream` skill, for example:

```
/stream how do I create a user token with the Node.js SDK?
```

To let your agent look up Stream API endpoints and query your Stream apps, add [Stream's MCP server](https://getstream.io/cli/docs/mcp/). In Claude Code:

```bash
claude mcp add --transport http stream https://mcp.getstream.io/mcp
```

## Moderate content

Stream Moderation works on its own: it checks text, images, audio and video from any app, and does not need Stream Chat.

```ts
import { StreamClient } from "@stream-io/node-sdk";

const client = new StreamClient("YOUR_API_KEY", "YOUR_API_SECRET");

const response = await client.moderation.check({
  entity_type: "comment", // your own content type; the "stream:" prefix is reserved
  entity_id: "comment-123",
  entity_creator_id: "user-456",
  moderation_payload: { texts: ["Selling a bike, pickup in the city"] },
  config_key: "my_policy", // a moderation policy from the dashboard or upsertConfig
});

console.log(response.recommended_action); // "keep", "flag" or "remove"
```

Act on `recommended_action` in your app: publish on `keep`, publish and review on `flag`, don't publish on `remove`. Flagged and removed content also goes to the review queue. See [Getting started](https://getstream.io/moderation/docs/node/) and the [Check docs](https://getstream.io/moderation/docs/node/content-moderation/check/).

## Package requirements

The package is tested against these environments:

- Node.js@22
- Node.js@24
- Bun@1

## What is Stream?

Stream allows developers to rapidly deploy scalable feeds, chat messaging, video and content moderation with an industry leading 99.999% uptime SLA guarantee.

Stream provides UI components and state handling that make it easy to build video calling for your app. All calls run on Stream's network of edge servers around the world, ensuring optimal latency and reliability.

## 👩‍💻 Free for Makers 👨‍💻

Stream is free for most side and hobby projects. To qualify, your project/company needs to have < 5 team members and < $10k in monthly revenue. Makers get $100 in monthly credit for video for free.

## 😎 Repo Overview 😎

This repo contains the Node server-side SDK developed by the team and Stream community. For a feature overview please visit our [roadmap](https://github.com/GetStream/protocol/discussions/177).

## Contributing

- How can I submit a sample app?
  - Apps submissions are always welcomed! 🥳 Open a pr with a proper description and we'll review it as soon as possible
- Spot a bug 🕷?
  - We welcome code changes that improve the apps or fix a problem. Please make sure to follow all best practices and add tests if applicable before submitting a Pull Request on Github.
