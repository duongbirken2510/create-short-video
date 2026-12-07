import React from "react";
import {HubLandscapeCover} from "../../shared/san-khau-live/LandscapeHub";
import {SAN_KHAU_VARIANTS} from "../../shared/san-khau-live/variants";

export const Cover: React.FC<{safe: boolean}> = ({safe}) => (
  <HubLandscapeCover safe={safe} variant={SAN_KHAU_VARIANTS.p2} />
);
