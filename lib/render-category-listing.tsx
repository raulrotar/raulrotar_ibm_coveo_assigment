import ProductList from "@/components/product-list";
import { ListingProvider } from "@/components/providers/providers";
import FacetGenerator from "@/components/facets/facet-generator";
import { buildParameterSerializer } from "@coveo/headless-react/ssr-commerce";
import ParameterManager from "@/components/parameter-manager";
import Sort from "@/components/sort";
import Pagination from "@/components/pagination";
import { fetchCoveoStaticState } from "@/lib/fetch-coveo-static-state";
import { CategoryConfig } from "@/lib/category-config";

export async function renderCategoryListing(
  category: CategoryConfig,
  searchParams: Promise<URLSearchParams>,
  url: string,
) {
  const { deserialize } = buildParameterSerializer();
  const urlParameters = deserialize(await searchParams);

  const categoryParameters = {
    ...urlParameters,
    cf: {
      ...urlParameters.cf,
      ec_category: [category.categoryValue],
    },
  };

  const { staticState, navigatorContext } = await fetchCoveoStaticState("listingEngineDefinition", {
    urlParameters: categoryParameters,
    url,
  });

  return (
    <ListingProvider staticState={staticState} navigatorContext={navigatorContext.marshal}>
      <ParameterManager url={navigatorContext.location} />
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">{category.displayName}</h1>
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-1 order-1 lg:order-1">
            <FacetGenerator />
          </div>

          {/* Main content: Products with sort and pagination */}
          <div className="lg:col-span-3 order-2 lg:order-2">
            <div className="flex justify-end mb-4">
              <Sort />
            </div>
            <ProductList />
            <div className="flex justify-end mt-6">
              <Pagination />
            </div>
          </div>
        </div>
      </div>
    </ListingProvider>
  );
}
