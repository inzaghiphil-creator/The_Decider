export type ProAccessState = {
  hasPro: boolean;
  source: "mock" | "revenuecat";
};

export async function getProAccessState(): Promise<ProAccessState> {
  return {
    hasPro: false,
    source: "mock",
  };
}

export async function purchasePro(): Promise<ProAccessState> {
  return {
    hasPro: true,
    source: "mock",
  };
}
