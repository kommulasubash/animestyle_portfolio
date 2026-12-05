// src/portfolio/services/ContentManager.ts

import { PanelContent, PanelType, PORTFOLIO_DATA } from '../data/PortfolioData';
import { BUILDING_CONFIGS, BuildingConfig } from '../BuildingContent';

class ContentManager {
  private static instance: ContentManager;
  private cache: Map<PanelType, PanelContent> = new Map();

  private constructor() {
    // Pre-warm cache with local TS data
    Object.values(PORTFOLIO_DATA).forEach(content => {
      this.cache.set(content.type, content);
    });
  }

  public static getInstance(): ContentManager {
    if (!ContentManager.instance) {
      ContentManager.instance = new ContentManager();
    }
    return ContentManager.instance;
  }

  public getBuildingConfig(buildingId: string): BuildingConfig | undefined {
    return BUILDING_CONFIGS[buildingId];
  }

  public async getContentForBuilding(buildingId: string): Promise<PanelContent | null> {
    const config = this.getBuildingConfig(buildingId);
    if (!config) return null;
    return this.getContentByType(config.panelType);
  }

  public async getContentByType(type: PanelType): Promise<PanelContent | null> {
    if (this.cache.has(type)) {
      // Simulate async behavior for future-proofing (e.g., network requests)
      return Promise.resolve(this.cache.get(type)!);
    }
    return null;
  }
}

export const contentManager = ContentManager.getInstance();
