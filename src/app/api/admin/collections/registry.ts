import type { Model } from "mongoose";
import { Service, CoachingPackage, Coach, FAQ } from "@/models";
import { CACHE_TAGS } from "@/config/site";
import type { CollectionName } from "@/lib/validation";

// eslint-disable-next-line @typescript-eslint/no-explicit-any -- models share one generic CRUD path
export const REGISTRY: Record<CollectionName, { model: Model<any>; tag: string; titleField: string }> = {
  services: { model: Service, tag: CACHE_TAGS.services, titleField: "title" },
  packages: { model: CoachingPackage, tag: CACHE_TAGS.packages, titleField: "name" },
  coaches: { model: Coach, tag: CACHE_TAGS.coaches, titleField: "name" },
  faqs: { model: FAQ, tag: CACHE_TAGS.faqs, titleField: "question" },
};

export const isCollection = (n: string): n is CollectionName => n in REGISTRY;
