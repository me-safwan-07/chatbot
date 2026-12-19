/* eslint-disable @typescript-eslint/no-namespace -- Prisma facade mirrors @prisma/client's merged value/namespace API. */
import type * as runtime from "@prisma/client/runtime/client";
import { Prisma as GeneratedPrisma, PrismaClient as GeneratedPrismaClient } from "../generated/prisma/client";
import type { PrismaClient as GeneratedPrismaClientType } from "../generated/prisma/client";
import type * as PrismaNamespaceTypes from "../generated/prisma/internal/prismaNamespace";
// import type * as PrismaModelTypes from "../generated/prisma/models";

export const PrismaClient = GeneratedPrismaClient;
export type PrismaClient<
  LogOpts extends PrismaNamespaceTypes.LogLevel = never,
  OmitOpts extends PrismaNamespaceTypes.PrismaClientOptions["omit"] =
    PrismaNamespaceTypes.PrismaClientOptions["omit"],
  ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs,
> = GeneratedPrismaClientType<LogOpts, OmitOpts, ExtArgs>;
export * as $Enums from "../generated/prisma/enums";
export * from "../generated/prisma/enums";
export type * from "../generated/prisma/models";
export type {
    Account,
    Session,
    User,
    ApiToken,
    Workspace,
    Space,
    MemberInWorkspace,
    WorkspaceInvitation,
    CustomDomain,
    Credentials,
    UserCredentials,
    VerificationToken,
    DashboardFolder,
    Typebot,
    Invitation,
    CollaboratorsOnTypebots,
    PublicTypebot,
    RuntimeMediaIdCache,
    Result,
    SetVariableHistoryItem,
    VisitedEdge,
    Log,
    Answer,
    AnswerV2,
    Coupon,
    Webhook,
    ClaimableCustomPlan,
    ChatSession,
    ThemeTemplate,
    BannedIp,
    SuppressedEmail
} from "../generated/prisma/client";
// Reaches into the generator's `internal/` path because Prisma 7's
// `prisma-client` provider does not re-export PrismaClientKnownRequestError
// from the public entrypoint. Revisit on every Prisma minor upgrade — the
// internal layout is not a stable surface.
export { PrismaClientKnownRequestError } from "../generated/prisma/internal/prismaNamespace";
export const Prisma = GeneratedPrisma;

