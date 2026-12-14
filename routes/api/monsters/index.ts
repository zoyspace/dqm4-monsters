import { defineHandler } from 'void'
import { catalog } from '../../../server/catalog'
export const GET = defineHandler(catalog)
