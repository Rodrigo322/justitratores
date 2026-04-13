import { createClient } from "next-sanity";
import { sanityEnv } from "@/lib/sanity/env";
import { isSanityConfigured } from "@/lib/sanity/env";

export const sanityClient = isSanityConfigured
  ? createClient({
      projectId: sanityEnv.projectId,
      dataset: sanityEnv.dataset,
      apiVersion: sanityEnv.apiVersion,
      useCdn: sanityEnv.useCdn,
      stega: false,
    })
  : null;

