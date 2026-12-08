import "server-only";
import { FOLLOWER_RANGE_OPTIONS } from "@/lib/validations/creator";
import {
  sanitizePostgrestSearch,
  sanitizeSpreadsheetCell,
  unsanitizeDisplayValue,
} from "@/lib/sanitize";
import { getSupabaseServerClient } from "@/lib/supabaseServer";
import type {
  BrandsQueryInput,
  BrandStatus,
  ContactQueryInput,
  ContactStatus,
  CreatorsQueryInput,
  CreatorStatus,
} from "@/lib/admin/schemas";

export interface CreatorRecord {
  id: string;
  created_at: string;
  full_name: string;
  email: string;
  phone: string;
  city: string;
  gender: string | null;
  age_range: string;
  instagram_handle: string;
  youtube_link: string | null;
  other_links: string | null;
  follower_range: string;
  avg_engagement: string | null;
  languages: string[];
  niches: string[];
  collab_type: "Paid" | "Barter" | "Both";
  expected_rate: string | null;
  previous_collabs: string | null;
  consent: boolean;
  consent_at: string;
  status: CreatorStatus;
  notes: string | null;
}

export interface BrandEnquiryRecord {
  id: string;
  created_at: string;
  company_name: string;
  contact_person: string;
  email: string;
  phone: string;
  budget_range: string;
  preferred_platforms: string[];
  message: string;
  status: BrandStatus;
  notes: string | null;
}

export interface ContactMessageRecord {
  id: string;
  created_at: string;
  name: string;
  email: string;
  phone: string | null;
  subject: string;
  message: string;
  status: ContactStatus;
  notes: string | null;
}

export interface PaginatedResult<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface DailySubmissionPoint {
  date: string;
  label: string;
  creators: number;
  brands: number;
  contact: number;
  total: number;
}

export interface RecentSubmissionSummary {
  id: string;
  type: "creator" | "brand" | "contact";
  typeLabel: string;
  title: string;
  subtitle: string;
  status: string;
  createdAt: string;
  href: string;
}

export interface AdminOverviewData {
  stats: {
    totalCreators: number;
    newCreatorsLast7Days: number;
    totalBrandEnquiries: number;
    newBrandEnquiries: number;
    totalContactMessages: number;
  };
  collabBreakdown: Record<"Paid" | "Barter" | "Both", number>;
  creatorStatusBreakdown: Record<CreatorStatus, number>;
  dailySubmissions: DailySubmissionPoint[];
  latestSubmissions: RecentSubmissionSummary[];
}

function cleanCreatorRecord(row: CreatorRecord): CreatorRecord {
  return {
    ...row,
    full_name: unsanitizeDisplayValue(row.full_name),
    email: unsanitizeDisplayValue(row.email),
    phone: unsanitizeDisplayValue(row.phone),
    city: unsanitizeDisplayValue(row.city),
    instagram_handle: unsanitizeDisplayValue(row.instagram_handle),
    youtube_link: row.youtube_link
      ? unsanitizeDisplayValue(row.youtube_link)
      : null,
    other_links: row.other_links ? unsanitizeDisplayValue(row.other_links) : null,
    previous_collabs: row.previous_collabs
      ? unsanitizeDisplayValue(row.previous_collabs)
      : null,
    notes: row.notes ? unsanitizeDisplayValue(row.notes) : null,
  };
}

function cleanBrandRecord(row: BrandEnquiryRecord): BrandEnquiryRecord {
  return {
    ...row,
    company_name: unsanitizeDisplayValue(row.company_name),
    contact_person: unsanitizeDisplayValue(row.contact_person),
    email: unsanitizeDisplayValue(row.email),
    phone: unsanitizeDisplayValue(row.phone),
    message: unsanitizeDisplayValue(row.message),
    notes: row.notes ? unsanitizeDisplayValue(row.notes) : null,
  };
}

function cleanContactRecord(row: ContactMessageRecord): ContactMessageRecord {
  return {
    ...row,
    name: unsanitizeDisplayValue(row.name),
    email: unsanitizeDisplayValue(row.email),
    phone: row.phone ? unsanitizeDisplayValue(row.phone) : null,
    subject: unsanitizeDisplayValue(row.subject),
    message: unsanitizeDisplayValue(row.message),
    notes: row.notes ? unsanitizeDisplayValue(row.notes) : null,
  };
}

function toDayStartIso(dateStr: string): string {
  return `${dateStr}T00:00:00.000Z`;
}

function toDayEndIso(dateStr: string): string {
  return `${dateStr}T23:59:59.999Z`;
}

function followerTierRank(value: string): number {
  const idx = (FOLLOWER_RANGE_OPTIONS as readonly string[]).indexOf(value);
  return idx === -1 ? 999 : idx;
}

export function buildQueryInputFromSearchParams<T>(
  rawParams: Record<string, string | string[] | undefined>,
  schema: { safeParse: (input: unknown) => { success: boolean; data?: T } }
): T | null {
  const flat: Record<string, string> = {};
  for (const [key, val] of Object.entries(rawParams)) {
    if (typeof val === "string") {
      flat[key] = val;
    } else if (Array.isArray(val) && typeof val[0] === "string") {
      flat[key] = val[0];
    }
  }
  const parsed = schema.safeParse(flat);
  return parsed.success && parsed.data ? parsed.data : null;
}

export async function listCreators(
  filters: CreatorsQueryInput,
  options: { forExport?: boolean } = {}
): Promise<PaginatedResult<CreatorRecord>> {
  const supabase = getSupabaseServerClient();
  let query = supabase.from("creators").select("*", { count: "exact" });

  if (filters.ids && filters.ids.length > 0) {
    query = query.in("id", filters.ids);
  }
  if (filters.status) {
    query = query.eq("status", filters.status);
  }
  if (filters.collabType) {
    query = query.eq("collab_type", filters.collabType);
  }
  if (filters.niche) {
    query = query.contains("niches", [filters.niche]);
  }
  if (filters.followerRange) {
    query = query.eq("follower_range", filters.followerRange);
  }
  if (filters.city) {
    const safeCity = sanitizePostgrestSearch(filters.city);
    if (safeCity) {
      query = query.ilike("city", `%${safeCity}%`);
    }
  }
  if (filters.from) {
    query = query.gte("created_at", toDayStartIso(filters.from));
  }
  if (filters.to) {
    query = query.lte("created_at", toDayEndIso(filters.to));
  }
  if (filters.q) {
    const safeQ = sanitizePostgrestSearch(filters.q);
    if (safeQ) {
      query = query.or(
        `full_name.ilike.%${safeQ}%,email.ilike.%${safeQ}%,phone.ilike.%${safeQ}%,instagram_handle.ilike.%${safeQ}%`
      );
    }
  }

  const ascending = filters.sortDir === "asc";
  const sortByFollowerRank = filters.sortBy === "follower_range";

  if (!sortByFollowerRank) {
    query = query.order(filters.sortBy, { ascending });
    if (!options.forExport) {
      const start = (filters.page - 1) * filters.pageSize;
      const end = start + filters.pageSize - 1;
      query = query.range(start, end);
    }
  } else {
    query = query.order("created_at", { ascending: false });
  }

  const { data, error, count } = await query;
  if (error) {
    throw error;
  }

  let items = ((data ?? []) as CreatorRecord[]).map(cleanCreatorRecord);

  if (sortByFollowerRank) {
    items.sort((a, b) => {
      const diff =
        followerTierRank(a.follower_range) - followerTierRank(b.follower_range);
      return ascending ? diff : -diff;
    });
  }

  const total = count ?? items.length;
  if (!options.forExport && sortByFollowerRank) {
    const start = (filters.page - 1) * filters.pageSize;
    items = items.slice(start, start + filters.pageSize);
  }

  return {
    items,
    total,
    page: filters.page,
    pageSize: filters.pageSize,
    totalPages: Math.max(1, Math.ceil(total / filters.pageSize)),
  };
}

export async function listBrandEnquiries(
  filters: BrandsQueryInput,
  options: { forExport?: boolean } = {}
): Promise<PaginatedResult<BrandEnquiryRecord>> {
  const supabase = getSupabaseServerClient();
  let query = supabase.from("brand_enquiries").select("*", { count: "exact" });

  if (filters.ids && filters.ids.length > 0) {
    query = query.in("id", filters.ids);
  }
  if (filters.status) {
    query = query.eq("status", filters.status);
  }
  if (filters.from) {
    query = query.gte("created_at", toDayStartIso(filters.from));
  }
  if (filters.to) {
    query = query.lte("created_at", toDayEndIso(filters.to));
  }
  if (filters.q) {
    const safeQ = sanitizePostgrestSearch(filters.q);
    if (safeQ) {
      query = query.or(
        `company_name.ilike.%${safeQ}%,contact_person.ilike.%${safeQ}%,email.ilike.%${safeQ}%,phone.ilike.%${safeQ}%`
      );
    }
  }

  query = query.order(filters.sortBy, {
    ascending: filters.sortDir === "asc",
  });

  if (!options.forExport) {
    const start = (filters.page - 1) * filters.pageSize;
    const end = start + filters.pageSize - 1;
    query = query.range(start, end);
  }

  const { data, error, count } = await query;
  if (error) {
    throw error;
  }

  const items = ((data ?? []) as BrandEnquiryRecord[]).map(cleanBrandRecord);
  const total = count ?? items.length;

  return {
    items,
    total,
    page: filters.page,
    pageSize: filters.pageSize,
    totalPages: Math.max(1, Math.ceil(total / filters.pageSize)),
  };
}

export async function listContactMessages(
  filters: ContactQueryInput,
  options: { forExport?: boolean } = {}
): Promise<PaginatedResult<ContactMessageRecord>> {
  const supabase = getSupabaseServerClient();
  let query = supabase.from("contact_messages").select("*", { count: "exact" });

  if (filters.ids && filters.ids.length > 0) {
    query = query.in("id", filters.ids);
  }
  if (filters.status) {
    query = query.eq("status", filters.status);
  }
  if (filters.from) {
    query = query.gte("created_at", toDayStartIso(filters.from));
  }
  if (filters.to) {
    query = query.lte("created_at", toDayEndIso(filters.to));
  }
  if (filters.q) {
    const safeQ = sanitizePostgrestSearch(filters.q);
    if (safeQ) {
      query = query.or(
        `name.ilike.%${safeQ}%,email.ilike.%${safeQ}%,subject.ilike.%${safeQ}%,message.ilike.%${safeQ}%`
      );
    }
  }

  query = query.order(filters.sortBy, {
    ascending: filters.sortDir === "asc",
  });

  if (!options.forExport) {
    const start = (filters.page - 1) * filters.pageSize;
    const end = start + filters.pageSize - 1;
    query = query.range(start, end);
  }

  const { data, error, count } = await query;
  if (error) {
    throw error;
  }

  const items = ((data ?? []) as ContactMessageRecord[]).map(
    cleanContactRecord
  );
  const total = count ?? items.length;

  return {
    items,
    total,
    page: filters.page,
    pageSize: filters.pageSize,
    totalPages: Math.max(1, Math.ceil(total / filters.pageSize)),
  };
}

export async function getAdminOverviewData(): Promise<AdminOverviewData> {
  const supabase = getSupabaseServerClient();
  const now = new Date();
  const sevenDaysAgo = new Date(
    now.getTime() - 7 * 24 * 60 * 60 * 1000
  ).toISOString();
  const thirtyDaysStart = new Date(
    Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() - 29)
  );
  const thirtyDaysIso = thirtyDaysStart.toISOString();

  const [
    totalCreatorsRes,
    newCreatorsRes,
    totalBrandsRes,
    newBrandsRes,
    totalContactsRes,
    creatorsMetaRes,
    recentCreatorsRes,
    recentBrandsRes,
    recentContactsRes,
    brands30Res,
    contacts30Res,
  ] = await Promise.all([
    supabase.from("creators").select("id", { count: "exact", head: true }),
    supabase
      .from("creators")
      .select("id", { count: "exact", head: true })
      .gte("created_at", sevenDaysAgo),
    supabase.from("brand_enquiries").select("id", { count: "exact", head: true }),
    supabase
      .from("brand_enquiries")
      .select("id", { count: "exact", head: true })
      .eq("status", "new"),
    supabase.from("contact_messages").select("id", { count: "exact", head: true }),
    supabase.from("creators").select("collab_type, status, created_at"),
    supabase
      .from("creators")
      .select("id, full_name, instagram_handle, status, created_at")
      .order("created_at", { ascending: false })
      .limit(5),
    supabase
      .from("brand_enquiries")
      .select("id, company_name, contact_person, status, created_at")
      .order("created_at", { ascending: false })
      .limit(5),
    supabase
      .from("contact_messages")
      .select("id, name, subject, status, created_at")
      .order("created_at", { ascending: false })
      .limit(5),
    supabase
      .from("brand_enquiries")
      .select("created_at")
      .gte("created_at", thirtyDaysIso),
    supabase
      .from("contact_messages")
      .select("created_at")
      .gte("created_at", thirtyDaysIso),
  ]);

  const creatorsMeta = (creatorsMetaRes.data ?? []) as Array<{
    collab_type: string;
    status: string;
    created_at: string;
  }>;

  const collabBreakdown: Record<"Paid" | "Barter" | "Both", number> = {
    Paid: 0,
    Barter: 0,
    Both: 0,
  };
  const creatorStatusBreakdown: Record<CreatorStatus, number> = {
    new: 0,
    contacted: 0,
    shortlisted: 0,
    rejected: 0,
  };

  for (const row of creatorsMeta) {
    if (row.collab_type in collabBreakdown) {
      collabBreakdown[row.collab_type as keyof typeof collabBreakdown] += 1;
    }
    if (row.status in creatorStatusBreakdown) {
      creatorStatusBreakdown[row.status as CreatorStatus] += 1;
    }
  }

  // Build dense 30-day series
  const dayBuckets = new Map<string, DailySubmissionPoint>();
  for (let i = 0; i < 30; i += 1) {
    const day = new Date(
      Date.UTC(
        thirtyDaysStart.getUTCFullYear(),
        thirtyDaysStart.getUTCMonth(),
        thirtyDaysStart.getUTCDate() + i
      )
    );
    const isoDay = day.toISOString().slice(0, 10);
    const label = day.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      timeZone: "UTC",
    });
    dayBuckets.set(isoDay, {
      date: isoDay,
      label,
      creators: 0,
      brands: 0,
      contact: 0,
      total: 0,
    });
  }

  for (const row of creatorsMeta) {
    const key = row.created_at?.slice(0, 10);
    const bucket = key ? dayBuckets.get(key) : undefined;
    if (bucket) {
      bucket.creators += 1;
      bucket.total += 1;
    }
  }
  for (const row of (brands30Res.data ?? []) as Array<{ created_at: string }>) {
    const key = row.created_at?.slice(0, 10);
    const bucket = key ? dayBuckets.get(key) : undefined;
    if (bucket) {
      bucket.brands += 1;
      bucket.total += 1;
    }
  }
  for (const row of (contacts30Res.data ?? []) as Array<{ created_at: string }>) {
    const key = row.created_at?.slice(0, 10);
    const bucket = key ? dayBuckets.get(key) : undefined;
    if (bucket) {
      bucket.contact += 1;
      bucket.total += 1;
    }
  }

  const latestCombined: RecentSubmissionSummary[] = [
    ...((recentCreatorsRes.data ?? []) as Array<{
      id: string;
      full_name: string;
      instagram_handle: string;
      status: string;
      created_at: string;
    }>).map((row) => ({
      id: row.id,
      type: "creator" as const,
      typeLabel: "Creator",
      title: unsanitizeDisplayValue(row.full_name),
      subtitle: unsanitizeDisplayValue(row.instagram_handle),
      status: row.status,
      createdAt: row.created_at,
      href: `/admin/creators?selected=${encodeURIComponent(row.id)}`,
    })),
    ...((recentBrandsRes.data ?? []) as Array<{
      id: string;
      company_name: string;
      contact_person: string;
      status: string;
      created_at: string;
    }>).map((row) => ({
      id: row.id,
      type: "brand" as const,
      typeLabel: "Brand Enquiry",
      title: unsanitizeDisplayValue(row.company_name),
      subtitle: unsanitizeDisplayValue(row.contact_person),
      status: row.status,
      createdAt: row.created_at,
      href: `/admin/brands?selected=${encodeURIComponent(row.id)}`,
    })),
    ...((recentContactsRes.data ?? []) as Array<{
      id: string;
      name: string;
      subject: string;
      status: string;
      created_at: string;
    }>).map((row) => ({
      id: row.id,
      type: "contact" as const,
      typeLabel: "Contact",
      title: unsanitizeDisplayValue(row.name),
      subtitle: unsanitizeDisplayValue(row.subject),
      status: row.status,
      createdAt: row.created_at,
      href: `/admin/contact?selected=${encodeURIComponent(row.id)}`,
    })),
  ]
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, 5);

  return {
    stats: {
      totalCreators: totalCreatorsRes.count ?? 0,
      newCreatorsLast7Days: newCreatorsRes.count ?? 0,
      totalBrandEnquiries: totalBrandsRes.count ?? 0,
      newBrandEnquiries: newBrandsRes.count ?? 0,
      totalContactMessages: totalContactsRes.count ?? 0,
    },
    collabBreakdown,
    creatorStatusBreakdown,
    dailySubmissions: Array.from(dayBuckets.values()),
    latestSubmissions: latestCombined,
  };
}

export type AdminTableName =
  | "creators"
  | "brand_enquiries"
  | "contact_messages";

export async function updateAdminRecord(
  table: AdminTableName,
  id: string,
  patch: { status?: string; notes?: string | null }
): Promise<{ ok: boolean; notFound?: boolean }> {
  const supabase = getSupabaseServerClient();
  const payload: Record<string, string | null> = {};

  if (patch.status !== undefined) {
    payload.status = patch.status;
  }
  if (patch.notes !== undefined) {
    payload.notes = patch.notes ? sanitizeSpreadsheetCell(patch.notes) : null;
  }

  const { data, error } = await supabase
    .from(table)
    .update(payload)
    .eq("id", id)
    .select("id")
    .maybeSingle();

  if (error) {
    throw error;
  }
  if (!data) {
    return { ok: false, notFound: true };
  }
  return { ok: true };
}

export async function bulkUpdateAdminStatus(
  table: AdminTableName,
  ids: string[],
  status: string
): Promise<number> {
  const supabase = getSupabaseServerClient();
  const { data, error } = await supabase
    .from(table)
    .update({ status })
    .in("id", ids)
    .select("id");

  if (error) {
    throw error;
  }
  return data?.length ?? 0;
}

export async function deleteAdminRecord(
  table: AdminTableName,
  id: string
): Promise<{ ok: boolean; notFound?: boolean }> {
  const supabase = getSupabaseServerClient();
  const { data, error } = await supabase
    .from(table)
    .delete()
    .eq("id", id)
    .select("id")
    .maybeSingle();

  if (error) {
    throw error;
  }
  if (!data) {
    return { ok: false, notFound: true };
  }
  return { ok: true };
}
