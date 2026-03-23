import type { Core } from '@strapi/strapi';

const register = ({ strapi }: { strapi: Core.Strapi }) => {
  // Components in server/src/components/ are auto-registered by Strapi v5
};

export default register;
