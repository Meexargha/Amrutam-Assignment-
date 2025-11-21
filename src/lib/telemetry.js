import { NodeSDK } from '@opentelemetry/sdk-node';
import { getNodeAutoInstrumentations } from '@opentelemetry/auto-instrumentations-node';

let sdk;
export async function initTelemetry(){
  if (process.env.NODE_ENV === 'test') return;
  sdk = new NodeSDK({
    instrumentations: [getNodeAutoInstrumentations()]
  });
  await sdk.start();
  console.log("OpenTelemetry initialized");
}
export async function shutdownTelemetry(){
  if (sdk) await sdk.shutdown();
}
