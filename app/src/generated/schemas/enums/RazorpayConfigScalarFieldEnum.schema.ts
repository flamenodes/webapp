import * as z from 'zod';

export const RazorpayConfigScalarFieldEnumSchema = z.enum(['id', 'mode', 'testKeyId', 'testKeySecret', 'prodKeyId', 'prodKeySecret', 'gstin', 'companyName', 'companyAddress', 'companyCity', 'companyZip', 'companyCountry', 'updatedAt', 'createdAt', 'pteroNodeId', 'pteroNodeMode', 'activeGateway', 'cashfreeTestAppId', 'cashfreeTestSecret', 'cashfreeProdAppId', 'cashfreeProdSecret'])

export type RazorpayConfigScalarFieldEnum = z.infer<typeof RazorpayConfigScalarFieldEnumSchema>;