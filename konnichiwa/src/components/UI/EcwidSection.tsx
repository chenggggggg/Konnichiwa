import { h } from 'preact';
import { useEffect, useState } from 'preact/hooks';
import './EcwidSection.css';

export function EcwidSection() {
  const [isScriptLoaded, setIsScriptLoaded] = useState(false);

  useEffect(() => {

    const scriptId = "ecwid-script";
    const existingScript = document.getElementById(scriptId);

    const initializeEcwid = () => {
      if (window.xCategoriesV2) {
        window.xCategoriesV2("id=my-categories-28376189");
      }
      if (window.Ecwid) {
        window.Ecwid.init();
      }
      if (window.xSearch) {
        window.xSearch("id=my-search-28376189");
      }
      if (window.xProductBrowser) {
        window.xProductBrowser(
          "categoriesPerRow=3",
          "views=grid(20,3) list(60) table(60)",
          "categoryView=grid",
          "searchView=list",
          "id=my-store-28376189"
        );
      }
      setIsScriptLoaded(true);
    };

    if (!existingScript) {
      const script = document.createElement("script");
      script.id = scriptId;
      script.src =
        "https://app.ecwid.com/script.js?28376189&data_platform=code&data_date=2024-06-19";
      script.async = false;
      script.onload = initializeEcwid;

      document.body.appendChild(script);
    } else {
      initializeEcwid();

      // Reload the window to make sure scripts are correctly loaded
      window.location.reload();
    }

    // Clean up function
    return () => {
      setIsScriptLoaded(false);
      const ecwidContainer = document.getElementById("my-store-28376189");
      if (ecwidContainer) {
        ecwidContainer.innerHTML = "";
      }
    };
  }, []);

  return (
    <div class="store-container bg-[#fef4f4]">
      <div class="grid grid-rows-2 sm:grid-rows-1 grid-cols-12 nav-container bg-[#8b4513]">
        <div class="row-start-1 col-span-11 sm:col-span-7 lg:col-span-9">
          <div id="my-categories-28376189"></div>
        </div>
        <div class="row-start-2 sm:row-start-1 col-span-12 sm:col-span-4 lg:col-span-2">
          <div id="my-search-28376189"></div>
        </div>
        <div class="row-start-1 col-span-2 sm:col-span-1 justify-self-end sm:justify-self-start z-10">
          <div class="ec-cart-widget"></div>
        </div>
      </div>
      <div class="xl:container mx-auto">
        <div class="py-10">
          <div id="my-store-28376189"></div>
        </div>
      </div>
    </div>
  );
}

export default EcwidSection;