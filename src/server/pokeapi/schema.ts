import { z } from "zod";

const species = z.object({
  id: z.number().int(),
  name: z.string(),
  description: z.array(z.object({ flavorText: z.string() })),
  detail: z.array(
    z.object({
      types: z.array(z.object({ type: z.object({ name: z.string() }).nullable() })),
      stats: z.array(z.object({ stat: z.object({ id: z.number().int() }).nullable(), baseStat: z.number() })),
      height: z.number().nullable(),
      weight: z.number().nullable(),
      moves: z.array(z.object({ id: z.number().int().nullable() })),
    }),
  ),
  genderRate: z.number().int().nullable(),
  evolutionChain: z
    .object({
      evolutions: z.array(
        z.object({
          id: z.number().int(),
          targetLevels: z.array(
            z.object({ level: z.number().int().nullable(), triggerType: z.number().int().nullable() }),
          ),
        }),
      ),
    })
    .nullable(),
  species: z.array(z.object({ genus: z.string() })),
});

export const pokedexResponse = z.object({
  data: z.object({ pokemon: z.array(species) }).optional(),
  errors: z.array(z.object({ message: z.string() })).optional(),
});

export type ApiSpecies = z.infer<typeof species>;
export type PokedexResponse = z.infer<typeof pokedexResponse>;
