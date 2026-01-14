export type RegistryMeta = {
  name: string;
  slug: string;
  description: string;
  category: string;
  tags: string[];
  dependencies: string[];
  usage: string;
  featured?: boolean;
};

export type RegistryItem = RegistryMeta & {
  demo: import("react").ComponentType;
  snippet: string;
};
