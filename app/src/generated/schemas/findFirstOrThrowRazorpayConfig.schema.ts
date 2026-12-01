import type { Prisma } from '../prisma/browser';
import * as z from 'zod';
import { RazorpayConfigOrderByWithRelationInputObjectSchema as RazorpayConfigOrderByWithRelationInputObjectSchema } from './objects/RazorpayConfigOrderByWithRelationInput.schema';
import { RazorpayConfigWhereInputObjectSchema as RazorpayConfigWhereInputObjectSchema } from './objects/RazorpayConfigWhereInput.schema';
import { RazorpayConfigWhereUniqueInputObjectSchema as RazorpayConfigWhereUniqueInputObjectSchema } from './objects/RazorpayConfigWhereUniqueInput.schema';
import { RazorpayConfigScalarFieldEnumSchema } from './enums/RazorpayConfigScalarFieldEnum.schema';

// Select schema needs to be in file to prevent circular imports
//------------------------------------------------------

export const RazorpayConfigFindFirstOrThrowSelectSchema: z.ZodType<Prisma.RazorpayConfigSelect> = z.object({
    id: z.boolean().optional(),
    mode: z.boolean().optional(),
    testKeyId: z.boolean().optional(),
    testKeySecret: z.boolean().optional(),
    prodKeyId: z.boolean().optional(),
    prodKeySecret: z.boolean().optional(),
    gstin: z.boolean().optional(),
    companyName: z.boolean().optional(),
    companyAddress: z.boolean().optional(),
    companyCity: z.boolean().optional(),
    companyZip: z.boolean().optional(),
    companyCountry: z.boolean().optional(),
    updatedAt: z.boolean().optional(),
    createdAt: z.boolean().optional(),
    pteroNodeId: z.boolean().optional(),
    pteroNodeMode: z.boolean().optional(),
    activeGateway: z.boolean().optional(),
    cashfreeTestAppId: z.boolean().optional(),
    cashfreeTestSecret: z.boolean().optional(),
    cashfreeProdAppId: z.boolean().optional(),
    cashfreeProdSecret: z.boolean().optional()
  }).strict() as unknown as z.ZodType<Prisma.RazorpayConfigSelect>;

export const RazorpayConfigFindFirstOrThrowSelectZodSchema = z.object({
    id: z.boolean().optional(),
    mode: z.boolean().optional(),
    testKeyId: z.boolean().optional(),
    testKeySecret: z.boolean().optional(),
    prodKeyId: z.boolean().optional(),
    prodKeySecret: z.boolean().optional(),
    gstin: z.boolean().optional(),
    companyName: z.boolean().optional(),
    companyAddress: z.boolean().optional(),
    companyCity: z.boolean().optional(),
    companyZip: z.boolean().optional(),
    companyCountry: z.boolean().optional(),
    updatedAt: z.boolean().optional(),
    createdAt: z.boolean().optional(),
    pteroNodeId: z.boolean().optional(),
    pteroNodeMode: z.boolean().optional(),
    activeGateway: z.boolean().optional(),
    cashfreeTestAppId: z.boolean().optional(),
    cashfreeTestSecret: z.boolean().optional(),
    cashfreeProdAppId: z.boolean().optional(),
    cashfreeProdSecret: z.boolean().optional()
  }).strict();

export const RazorpayConfigFindFirstOrThrowSchema: z.ZodType<Prisma.RazorpayConfigFindFirstOrThrowArgs> = z.object({ select: RazorpayConfigFindFirstOrThrowSelectSchema.optional(),  orderBy: z.union([RazorpayConfigOrderByWithRelationInputObjectSchema, RazorpayConfigOrderByWithRelationInputObjectSchema.array()]).optional(), where: RazorpayConfigWhereInputObjectSchema.optional(), cursor: RazorpayConfigWhereUniqueInputObjectSchema.optional(), take: z.number().optional(), skip: z.number().optional(), distinct: z.union([RazorpayConfigScalarFieldEnumSchema, RazorpayConfigScalarFieldEnumSchema.array()]).optional() }).strict() as unknown as z.ZodType<Prisma.RazorpayConfigFindFirstOrThrowArgs>;

export const RazorpayConfigFindFirstOrThrowZodSchema = z.object({ select: RazorpayConfigFindFirstOrThrowSelectSchema.optional(),  orderBy: z.union([RazorpayConfigOrderByWithRelationInputObjectSchema, RazorpayConfigOrderByWithRelationInputObjectSchema.array()]).optional(), where: RazorpayConfigWhereInputObjectSchema.optional(), cursor: RazorpayConfigWhereUniqueInputObjectSchema.optional(), take: z.number().optional(), skip: z.number().optional(), distinct: z.union([RazorpayConfigScalarFieldEnumSchema, RazorpayConfigScalarFieldEnumSchema.array()]).optional() }).strict();