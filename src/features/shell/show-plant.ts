import {
  CommonActions,
  type ParamListBase,
  type StackNavigationState,
} from 'expo-router/react-navigation';

type StackState = StackNavigationState<ParamListBase>;

export const PROFILE_ROUTE = 'plants/[id]/index';

export function selectedPlantId(state: StackState): string | undefined {
  const params = state.routes[state.index]?.params as { id?: string } | undefined;
  return params?.id;
}

/**
 * Replaces everything above the collection with one plant's profile. This is a single action so
 * that `usePreventRemove` can block it as a whole when a screen above has an unsaved draft.
 */
export function showPlant(state: StackState, id: string) {
  const collection = state.routes.find((route) => route.name === 'index') ?? { name: 'index' };
  // The router ignores partial states, so spread the current one. It assigns any missing keys.
  return CommonActions.reset({
    ...state,
    index: 1,
    routes: [collection, { name: PROFILE_ROUTE, params: { id } }],
  } as StackState);
}
