import { useSeo } from './useSeo';

/** @deprecated Prefer useSeo with title and description */
export const usePageTitle = (title: string) => {
  useSeo({ title });
};
