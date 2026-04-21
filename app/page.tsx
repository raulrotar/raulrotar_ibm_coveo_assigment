import { fetchCoveoStaticState } from "@/lib/fetch-coveo-static-state";
import { RecommendationProvider } from "@/components/providers/providers";
import PopularViewed from "@/components/recommendations/popular-viewed";

export default async function Home() {
  const { staticState, navigatorContext } = await fetchCoveoStaticState("recommendationEngineDefinition", {
    recommendationsSlots: ["popularViewed"],
  });

  return (
    <RecommendationProvider staticState={staticState} navigatorContext={navigatorContext.marshal}>
      <div>
        <h2>Welcome to our commerce store </h2>
        <PopularViewed />
      </div>
    </RecommendationProvider>
  );
}

export const dynamic = "force-dynamic";
