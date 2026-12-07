import React from "react";
import {HubPortraitCover} from "../../shared/san-khau-live/PortraitHub";
import {SAN_KHAU_VARIANTS} from "../../shared/san-khau-live/variants";

export const Cover: React.FC<{safe: boolean}> = ({safe}) => (
  <HubPortraitCover safe={safe} variant={SAN_KHAU_VARIANTS.p1} />
);
