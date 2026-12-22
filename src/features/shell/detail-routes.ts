import {
  CommonActions,
  type ParamListBase,
  type StackNavigationState,
} from 'expo-router/react-navigation';

type StackState = StackNavigationState<ParamListBase>;

/** A screen the collection pane can open beside itself. */
export type DetailRoute = { name: string; params?: { id: string } };

export const newPlantRoute: DetailRoute = { name: 'plants/new' };

export function profileRoute(id: string): DetailRoute {
  return { name: 'plants/[id]/index', params: { id } };
}

export function selectedPlantId(state: StackState): string | undefined {
  const params = state.routes[state.index]?.params as { id?: string } | undefined;
  return params?.id;
}

export function isShowing(state: StackState, route: DetailRoute) {
  return (
    state.routes[state.index]?.name === route.name && selectedPlantId(state) === route.params?.id
  );
}

/**
 * Replaces everything above the collection with one screen. This is a single action so that
 * `usePreventRemove` can block it as a whole when a screen above has unsaved input.
 */
export function showBesideCollection(state: StackState, route: DetailRoute) {
  const collection = state.routes.find(({ name }) => name === 'index') ?? { name: 'index' };
  // The router ignores partial states, so spread the current one. It assigns any missing keys.
  return CommonActions.reset({ ...state, index: 1, routes: [collection, route] } as StackState);
}
