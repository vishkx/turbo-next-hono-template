import { afterEach } from "bun:test";
import { GlobalRegistrator } from "@happy-dom/global-registrator";

// Gives the tests a browser-like page to render into
GlobalRegistrator.register({ url: "http://localhost:3001/" });

const { cleanup } = await import("@testing-library/react");
afterEach(cleanup);
