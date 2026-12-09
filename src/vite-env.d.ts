/// <reference types="vite/client" />

interface ImportMetaEnv {
  /**
   * Catalog data source: `sample` (bundled DummyJSON snapshot) or `remote`
   * (live DummyJSON API with the snapshot as fallback). Defaults to `sample`.
   */
  readonly VITE_CATALOG_SOURCE?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
