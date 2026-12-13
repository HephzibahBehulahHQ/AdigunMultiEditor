export const parts = {
 R:['Resistor','10kΩ','M-60 0H-37l6-12 12 24 12-24 12 24 12-24 12 24 8-12H60'],
 C:['Capacitor','100nF','M-60 0H-5M-5-34v68M5-34v68M5 0h55'],
 L:['Inductor','10mH','M-60 0h24a9 9 0 0 1 18 0 9 9 0 0 1 18 0 9 9 0 0 1 18 0 9 9 0 0 1 18 0h24'],
 D:['Diode','1N4148','M-60 0H-15M-15-15V15L15 0ZM15-15V15M15 0H60'],
 V:['Voltage source','5V','M-60 0h18m84 0h18M42 0a42 42 0 1 0-84 0 42 42 0 1 0 84 0M-14-9v18m-9-9h18M16-9v18'],
 Q:['Transistor','NPN','M-60 0h41m0-18v36m0-11L20 20h40m-79-27L20-20h40M5 19l15 1-8-12',[[-60,0],[60,-20],[60,20]]],
 U:['AND gate','AND','M-60-20H-30M-60 20H-30M-30-30H0A30 30 0 0 1 0 30H-30ZM30 0H60',[[-60,-20],[-60,20],[60,0]]],
 IC:['Integrated circuit','IC','M-40-40H40V40H-40ZM-60-20H-40M-60 0H-40M-60 20H-40M40-20H60M40 0H60M40 20H60',[[-60,-20],[-60,0],[-60,20],[60,-20],[60,0],[60,20]]],
 G:['Ground','','M0-20V14M-20 14H20M-14 21H14M-7 28H7',[[0,-20]]]
};
import {simulatorOmronSwitches} from './simulator-omron-switches.mjs';
import {simulatorKingbrightDisplays} from './simulator-kingbright-displays.mjs';
import {simulatorRs485} from './simulator-rs485.mjs';
import {simulatorSmbj} from './simulator-smbj.mjs';
import * as simulatorNexperiaDiodes from './simulator-nexperia-diodes.mjs';
import * as simulatorVishayCrcw from './simulator-vishay-crcw.mjs';
import * as simulatorKemetC0g from './simulator-kemet-c0g.mjs';
import * as simulatorCoilcraftTransformers from './simulator-coilcraft-transformers.mjs';
import {simulatorCoilcraftInductors} from './simulator-coilcraft-inductors.mjs';
import {rows as simulatorAdditionalBipolar} from './simulator-nexperia-bjt-additional.mjs';
import {simulatorNexperiaBipolar} from './simulator-nexperia-bipolar.mjs';
import {simulatorNexperiaMosfet} from './simulator-nexperia-mosfet.mjs';
import {simulatorTiHc} from './simulator-ti-hc.mjs?v=6';
import {simulatorStTriac} from './simulator-st-triac.mjs?v=2';
import {simulatorStLm317} from './simulator-st-lm317.mjs';
import {simulatorStL78} from './simulator-st-l78.mjs';
import {simulatorEeprom} from './simulator-eeprom.mjs';
import {simulatorSamtecHeaders} from './simulator-samtec-headers.mjs';
import {coilcraftAcModels} from './simulator-coilcraft-ac.mjs?v=7';
import {sourceParts as coilcraftParts} from './simulator-coilcraft.mjs?v=18';
import {autoCadRevision,feedthroughTerminals,protectiveEarthTerminals,disconnectTerminals} from './autocad-terminals.mjs?v=29';
import {cylindricalCh10x38} from './autocad-eti-ch10x38.mjs?v=1';
import {longBodyNhLinks} from './autocad-eti-nh-xl.mjs?v=1';
import {fuseBases as singlePoleFuseBases} from './autocad-eti-fuse-bases-1p.mjs?v=1';
import {fuseBases as threePoleFuseBases} from './autocad-eti-fuse-bases-3p.mjs?v=1';
import {fuseHolders} from './autocad-eti-fuse-holders.mjs?v=1';
import {camSwitchVariants} from './autocad-eti-cam-switches.mjs?v=1';
import {relays as finderSeries41} from './autocad-finder-series41.mjs?v=1';
import {relays as finderSeries43} from './autocad-finder-series43.mjs?v=1';
import {relays as finderSeries45} from './autocad-finder-series45.mjs?v=1';
import {relays as finderSeries46} from './autocad-finder-series46.mjs?v=1';
import {relays as finderSeries56} from './autocad-finder-series56.mjs?v=1';
import {relays as finderSeries56Part2} from './autocad-finder-series56-part-2.mjs?v=1';
import {relays as finderSeries62} from './autocad-finder-series62.mjs?v=1';
import {relays as finderSeries62Part2} from './autocad-finder-series62-part-2.mjs?v=1';
import {relays as finderSeries66} from './autocad-finder-series66.mjs?v=1';
import {interfaceRelays} from './autocad-interface-relays.mjs?v=1';
import {capacitorVariants} from './autocad-eti-lpc-capacitors.mjs?v=1';
import {panelControls} from './autocad-panel-controls.mjs?v=1';
import {siemensPlcDevices} from './autocad-siemens-plc.mjs?v=1';
import {industrialDevices} from './autocad-industrial-devices.mjs?v=1';
import {coilSwitchVariants as industrialMotorContactor1} from './autocad-industrial-motor-contactor-1.mjs?v=1';
import {coilSwitchVariants as industrialMotorContactor2} from './autocad-industrial-motor-contactor-2.mjs?v=1';
import {coilSwitchVariants as industrialMotorContactor3} from './autocad-industrial-motor-contactor-3.mjs?v=1';
import {coilSwitchVariants as industrialMotorContactor4} from './autocad-industrial-motor-contactor-4.mjs?v=1';
import {coilSwitchVariants as modularContactor1} from './autocad-modular-contactor-1.mjs?v=1';
import {coilSwitchVariants as modularContactor2} from './autocad-modular-contactor-2.mjs?v=1';
import {coilSwitchVariants as modularContactor3} from './autocad-modular-contactor-3.mjs?v=1';
import {coilSwitchVariants as modularContactor4} from './autocad-modular-contactor-4.mjs?v=1';
import {coilSwitchVariants as modularStepRelay1} from './autocad-modular-step-relay-1.mjs?v=1';
import {coilSwitchVariants as modularStepRelay2} from './autocad-modular-step-relay-2.mjs?v=1';
import {surgeVariants as legacySurge1} from './autocad-eti-spd-legacy-1.mjs?v=1';
import {surgeVariants as modularSurge1} from './autocad-eti-spd-modular-1.mjs?v=1';
import {surgeVariants as overheadSurge1} from './autocad-eti-spd-overhead-1.mjs?v=1';
import {surgeVariants as overheadSurge2} from './autocad-eti-spd-overhead-2.mjs?v=1';
import {surgeVariants as overheadSurge3} from './autocad-eti-spd-overhead-3.mjs?v=1';
import {breakerVariants as residualKzs4m3pN} from './autocad-eti-kzs4m-3p-n.mjs?v=1';
import {breakerVariants as residualKzs4m2p} from './autocad-eti-kzs4m-2p.mjs?v=1';
import {breakerVariants as residualKzs4m3p} from './autocad-eti-kzs4m-3p.mjs?v=1';
import {breakerVariants as residualKzs2m1pN} from './autocad-eti-kzs2m-1p-n.mjs?v=1';
import {breakerVariants as residualKzs2m2p2p} from './autocad-eti-kzs2m2p-2p.mjs?v=1';
import {breakerVariants as residualKzs1mUni1pN} from './autocad-eti-kzs1m-uni-1p-n.mjs?v=1';
import {breakerVariants as residualKzs1mFn1pN} from './autocad-eti-kzs1m-fn-1p-n.mjs?v=1';
import {breakerVariants as residualKzsafdd2p} from './autocad-eti-kzsafdd-2p.mjs?v=1';
import {breakerVariants as residualEfi2NeutralRight} from './autocad-eti-efi-2-neutral-right.mjs?v=1';
import {breakerVariants as residualEfi2NeutralLeft} from './autocad-eti-efi-2-neutral-left.mjs?v=1';
import {breakerVariants as residualEfi4NeutralRight} from './autocad-eti-efi-4-neutral-right.mjs?v=1';
import {breakerVariants as residualEfi4NeutralLeft} from './autocad-eti-efi-4-neutral-left.mjs?v=1';
import {relays as finderSeries40} from './autocad-finder-series40.mjs?v=1';
import {relays as finderSeries40Part2} from './autocad-finder-series40-part-2.mjs?v=1';
import {relays as finderSeries40Part3} from './autocad-finder-series40-part-3.mjs?v=1';
import {relays as finderSeries40Part4} from './autocad-finder-series40-part-4.mjs?v=1';
import {relays as finderSeries40Part5} from './autocad-finder-series40-part-5.mjs?v=1';
import {relays as finderSeries40Part6} from './autocad-finder-series40-part-6.mjs?v=1';
import {relays as finderSeries55} from './autocad-finder-series55.mjs?v=1';
import {relays as finderSeries55Part2} from './autocad-finder-series55-part-2.mjs?v=1';
import {relays as finderSeries55Part3} from './autocad-finder-series55-part-3.mjs?v=1';
import {relays as finderSeries55Part4} from './autocad-finder-series55-part-4.mjs?v=1';
import {relays as finderSeries55Part5} from './autocad-finder-series55-part-5.mjs?v=1';
import {relays as finderSeries55Part6} from './autocad-finder-series55-part-6.mjs?v=1';
import {relays as finderSeries60} from './autocad-finder-series60.mjs?v=1';
import {relays as finderSeries60Part2} from './autocad-finder-series60-part-2.mjs?v=1';
import {relays as finderSeries60Part3} from './autocad-finder-series60-part-3.mjs?v=1';
import {transformerVariants as standardCenterTap} from './autocad-eti-transformer-standard-center-tap.mjs?v=1';
import {transformerVariants as euroCenterTap} from './autocad-eti-transformer-euro-center-tap.mjs?v=1';
import {transformerVariants as euroDual} from './autocad-eti-transformer-euro-dual.mjs?v=1';
import {transformerVariants as standardSingle} from './autocad-eti-transformer-standard-single.mjs?v=1';
import {breakerVariants as etimat6SinglePole} from './autocad-eti-etimat6-1p.mjs?v=1';
import {breakerVariants as etimat6SinglePoleNeutral} from './autocad-eti-etimat6-1p-n.mjs?v=1';
import {breakerVariants as etimat6DoublePole} from './autocad-eti-etimat6-2p.mjs?v=1';
import {breakerVariants as etimat6ThreePole} from './autocad-eti-etimat6-3p.mjs?v=1';
import {breakerVariants as etimat6ThreePoleNeutral} from './autocad-eti-etimat6-3p-n.mjs?v=1';
import {breakerVariants as eb23p} from './autocad-eti-eb2-3p.mjs?v=1';
import {breakerVariants as eb24p} from './autocad-eti-eb2-4p.mjs?v=1';
import {breakerVariants as eb2s3p} from './autocad-eti-eb2s-3p.mjs?v=1';
import {breakerVariants as eb2s4p} from './autocad-eti-eb2s-4p.mjs?v=1';
import {breakerVariants as etimatp10Qc3pN} from './autocad-eti-etimatp10-qc-3p-n.mjs?v=1';
import {breakerVariants as etimatp10Dc1p} from './autocad-eti-etimatp10-dc-1p.mjs?v=1';
import {breakerVariants as etimatp10Dc2p} from './autocad-eti-etimatp10-dc-2p.mjs?v=1';
import {breakerVariants as etimatp61p} from './autocad-eti-etimatp6-1p.mjs?v=1';
import {breakerVariants as etimatp61pN} from './autocad-eti-etimatp6-1p-n.mjs?v=1';
import {breakerVariants as etimatp62p} from './autocad-eti-etimatp6-2p.mjs?v=1';
import {breakerVariants as etimatp63pN} from './autocad-eti-etimatp6-3p-n.mjs?v=1';
import {breakerVariants as etimatp101p} from './autocad-eti-etimatp10-1p.mjs?v=1';
import {breakerVariants as etimatp101pN} from './autocad-eti-etimatp10-1p-n.mjs?v=1';
import {breakerVariants as etimatp102p} from './autocad-eti-etimatp10-2p.mjs?v=1';
import {breakerVariants as etimatp103p} from './autocad-eti-etimatp10-3p.mjs?v=1';
import {breakerVariants as etimatp103pN} from './autocad-eti-etimatp10-3p-n.mjs?v=1';
import {breakerVariants as etimat101p} from './autocad-eti-etimat10-1p.mjs?v=1';
import {breakerVariants as etimat102p} from './autocad-eti-etimat10-2p.mjs?v=1';
import {breakerVariants as etimat103p} from './autocad-eti-etimat10-3p.mjs?v=1';
import {breakerVariants as etimat103pN} from './autocad-eti-etimat10-3p-n.mjs?v=1';
import {breakerVariants as etimat104p} from './autocad-eti-etimat10-4p.mjs?v=1';
import {breakerVariants as etimat101pN} from './autocad-eti-etimat10-1p-n.mjs?v=1';
import {breakerVariants as etimatp63p} from './autocad-eti-etimatp6-3p.mjs?v=1';
import {breakerVariants as etimat1n1pN} from './autocad-eti-etimat1n-1p-n.mjs?v=1';
import {fuseVariants as mediumVoltageFuses1} from './autocad-eti-medium-voltage-1.mjs?v=1';
import {fuseVariants as mediumVoltageFuses2} from './autocad-eti-medium-voltage-2.mjs?v=1';
import {fuseVariants as mediumVoltageFuses3} from './autocad-eti-medium-voltage-3.mjs?v=1';
import {fuseVariants as mediumVoltageFuses4} from './autocad-eti-medium-voltage-4.mjs?v=1';
import {fuseVariants as mediumVoltageFuses5} from './autocad-eti-medium-voltage-5.mjs?v=1';
import {fuseVariants as bottleFuses} from './autocad-eti-bottle.mjs?v=1';
import * as semiconductorCh10x38 from './autocad-eti-semiconductor-ch10x38.mjs?v=1';
import * as semiconductorCh14x51 from './autocad-eti-semiconductor-ch14x51.mjs?v=1';
import * as semiconductorCh14x51P from './autocad-eti-semiconductor-ch14x51-p.mjs?v=1';
import * as semiconductorCh22x58 from './autocad-eti-semiconductor-ch22x58.mjs?v=1';
import * as semiconductorCh22x58P from './autocad-eti-semiconductor-ch22x58-p.mjs?v=1';
import * as semiconductorCh10x85 from './autocad-eti-semiconductor-ch10x85.mjs?v=1';
import * as semiconductorCh10x85su from './autocad-eti-semiconductor-ch10x85su.mjs?v=1';
import * as semiconductorCh10x38su from './autocad-eti-semiconductor-ch10x38su.mjs?v=1';
import * as semiconductorUltraquickSlottedBlade from './autocad-eti-semiconductor-ultraquick-slotted-blade.mjs?v=1';
import * as semiconductorUltraquickKnifeBlade from './autocad-eti-semiconductor-ultraquick-knife-blade.mjs?v=1';
import * as semiconductorUltraquickThreadedStud from './autocad-eti-semiconductor-ultraquick-threaded-stud.mjs?v=1';
import * as semiconductorUltraquickBoltedLug from './autocad-eti-semiconductor-ultraquick-bolted-lug.mjs?v=1';
import * as semiconductorUltraquickThreadedTerminal from './autocad-eti-semiconductor-ultraquick-threaded-terminal.mjs?v=1';
import * as semiconductorGreenProtectNhS from './autocad-eti-semiconductor-green-protect-nh-s.mjs?v=1';
import * as semiconductorGreenProtectNhU from './autocad-eti-semiconductor-green-protect-nh-u.mjs?v=1';
import * as semiconductorGreenProtectNhG from './autocad-eti-semiconductor-green-protect-nh-g.mjs?v=1';
import * as semiconductorGreenProtectNhSIndicator from './autocad-eti-semiconductor-green-protect-nh-s-indicator.mjs?v=1';
import * as semiconductorGreenProtectNhUIndicator from './autocad-eti-semiconductor-green-protect-nh-u-indicator.mjs?v=1';
import * as semiconductorGreenProtectNhGIndicator from './autocad-eti-semiconductor-green-protect-nh-g-indicator.mjs?v=1';
import * as semiconductorGreenProtectNhE from './autocad-eti-semiconductor-green-protect-nh-e.mjs?v=1';
import * as semiconductorGreenProtectNhEIndicator from './autocad-eti-semiconductor-green-protect-nh-e-indicator.mjs?v=1';
import * as semiconductorGreenProtectNh from './autocad-eti-semiconductor-green-protect-nh.mjs?v=1';
import * as nh000 from './autocad-eti-nh000.mjs?v=1';
import * as nh00 from './autocad-eti-nh00.mjs?v=1';
import * as nh1c from './autocad-eti-nh1c.mjs?v=1';
import * as nh1 from './autocad-eti-nh1.mjs?v=1';
import * as nh2c from './autocad-eti-nh2c.mjs?v=1';
import * as nh2 from './autocad-eti-nh2.mjs?v=1';
import * as nh3 from './autocad-eti-nh3.mjs?v=1';
import * as nh4a from './autocad-eti-nh4a.mjs?v=1';
import * as nh0 from './autocad-eti-nh0.mjs?v=1';
import * as nh3c from './autocad-eti-nh3c.mjs?v=1';
import * as nhs1110 from './autocad-eti-nhs1-110.mjs?v=1';
import * as nh1K from './autocad-eti-nh1-k.mjs?v=1';
import * as nhs2110 from './autocad-eti-nhs2-110.mjs?v=1';
import * as nh2K from './autocad-eti-nh2-k.mjs?v=1';
import * as nhs3110 from './autocad-eti-nhs3-110.mjs?v=1';
import * as nh3K from './autocad-eti-nh3-k.mjs?v=1';
import * as nh4 from './autocad-eti-nh4.mjs?v=1';
import * as greenProtectNh from './autocad-eti-green-protect-nh.mjs?v=1';
import * as greenProtectNhG from './autocad-eti-green-protect-nh-g.mjs?v=1';
import * as greenProtectNhS from './autocad-eti-green-protect-nh-s.mjs?v=1';
import * as greenProtectNhU from './autocad-eti-green-protect-nh-u.mjs?v=1';
import * as cylindricalFuse1 from './autocad-eti-ch10x85.mjs?v=1';
import * as cylindricalFuse2 from './autocad-eti-ch14x51.mjs?v=1';
import * as cylindricalFuse3 from './autocad-eti-ch8x32.mjs?v=1';
import * as cylindricalFuse4 from './autocad-eti-ch22x58.mjs?v=1';
import * as cylindricalFuse5 from './autocad-eti-ch5x20.mjs?v=1';
import * as cylindricalFuse6 from './autocad-eti-ch6-3x32.mjs?v=1';
import * as cylindricalFuse7 from './autocad-eti-green-protect-ch.mjs?v=1';
import * as cylindricalFuse8 from './autocad-eti-green-protect-ch-su.mjs?v=1';
import * as cylindricalFuse9 from './autocad-eti-green-protect-ch-in.mjs?v=1';
import {securityIcons} from './drawsheet-security.mjs?v=21';
import {ciscoSafeFamilies} from './drawsheet-cisco-safe.mjs?v=22';
import {bpmnPoolFamilies} from './drawsheet-bpmn-pools.mjs';
import {bpmnChoreographyFamilies} from './drawsheet-bpmn-choreography.mjs';
import {bpmnContainerFamilies} from './drawsheet-bpmn-containers.mjs';
import {bpmnTaskFamilies} from './drawsheet-bpmn-tasks.mjs';
import {bpmnCoreFamilies} from './drawsheet-bpmn-core.mjs';
import {archimateFamilies} from './drawsheet-archimate.mjs';
import {googleCloudCardFamilies} from './drawsheet-google-cloud-cards.mjs';
import {googleCloudFamilies} from './drawsheet-google-cloud.mjs';
import {ibmGroupFamily} from './drawsheet-ibm-groups.mjs';
import {ibmCompositeFamilies} from './drawsheet-ibm-composites.mjs';
import {ibmBoxFamily} from './drawsheet-ibm-boxes.mjs';
import {drawsheetElbows,elbowRoute} from './drawsheet-elbows.mjs';
import {strokeStencilFamily} from './drawsheet-drawing-strokes.mjs?v=2';
import {processBarFamily,processStepFamily} from './drawsheet-process-bar.mjs';
import {generalStencilFamily,generalTextFamily,autosizeTextType,autosizeTextLayout} from './drawsheet-general-shapes.mjs?v=15';
import {stencilFamilies} from './drawsheet-basic-arrows.mjs?v=8';
import {ibmFamilies} from './drawsheet-ibm.mjs';
import {salesforceComponentFamily} from './drawsheet-salesforce-components.mjs';
import {salesforceFamilies} from './drawsheet-salesforce.mjs';
import {sitemapFamily} from './drawsheet-sitemap.mjs';
import {kubernetesFamilies} from './drawsheet-kubernetes.mjs';
import {veeamFamilies} from './drawsheet-veeam.mjs';
import {networkTopologyFamily} from './drawsheet-network-topologies.mjs?v=2';
import {networkFamilies} from './drawsheet-network.mjs';
import {rackFamilies} from './drawsheet-racks.mjs';
import {openStackFamilies} from './drawsheet-openstack.mjs';
import {officeFamilies} from './drawsheet-office.mjs';
import {citrixFamilies} from './drawsheet-citrix.mjs';
import {alliedTelesisFamilies} from './drawsheet-allied-telesis.mjs';
import {cumulusFamilies} from './drawsheet-cumulus.mjs?v=2';
import {sysmlNoteRows} from './drawsheet-sysml.mjs';
import {dynamics365Families} from './drawsheet-dynamics365.mjs';
import {mockupArtworkFamilies} from './drawsheet-mockup-artwork.mjs';
import {mockupNavigationFamily} from './drawsheet-mockup-navigation.mjs';
import {mockupFormFamily} from './drawsheet-mockup-forms.mjs?v=2';
import {mockupFormattingFamily} from './drawsheet-mockup-formatting.mjs';
import {mockupProgressFamily} from './drawsheet-mockup-progress.mjs';
import {mockupRatingFamily} from './drawsheet-mockup-rating.mjs';
import {mockupRulerFamily} from './drawsheet-mockup-rulers.mjs';
import {mockupTableFamily} from './drawsheet-mockup-tables.mjs';
import {mockupPinFamily,mobilePinFamily} from './drawsheet-mockup-pins.mjs?v=2';
import {mockupChoiceFamily} from './drawsheet-mockup-choice.mjs';
import {mockupWidgetFamily} from './drawsheet-mockup-widgets.mjs';
import {bootstrapExtraFamily} from './drawsheet-bootstrap-extras.mjs';
import {bootstrapPageLayoutFamily} from './drawsheet-bootstrap-page-layouts.mjs';
import {bootstrapNavigationFamily} from './drawsheet-bootstrap-navigation.mjs';
import {bootstrapInputFamily} from './drawsheet-bootstrap-input-layouts.mjs';
import {bootstrapFormFamily} from './drawsheet-bootstrap-forms.mjs';
import {bootstrapLayoutFamily} from './drawsheet-bootstrap-layouts.mjs?v=2';
import {bootstrapControlFamily} from './drawsheet-bootstrap-controls.mjs';
import {atlassianIssueFamily} from './drawsheet-atlassian-issue.mjs';
import {atlassianLegacyFamily} from './drawsheet-atlassian-legacy.mjs';
import {atlassianTableFamily} from './drawsheet-atlassian-tables.mjs';
import {atlassianFormDetailFamily} from './drawsheet-atlassian-form-details.mjs';
import {atlassianMessageFamily} from './drawsheet-atlassian-messages.mjs';
import {atlassianSelectFamily} from './drawsheet-atlassian-selects.mjs?v=2';
import {atlassianLogoFamily} from './drawsheet-atlassian-logos.mjs';
import {atlassianIconFamilies} from './drawsheet-atlassian-icons.mjs';
import {atlassianCompositeFamily} from './drawsheet-atlassian-composites.mjs?v=9';
import {atlassianStatusFamily} from './drawsheet-atlassian-status.mjs';
import {atlassianControlFamily} from './drawsheet-atlassian-controls.mjs';
import {sapProtocolLayoutFamily} from './drawsheet-sap-protocol-layouts.mjs?v=2';
import {sapProtocolBadgeFamily} from './drawsheet-sap-protocol-badges.mjs';
import {sapClientFamily} from './drawsheet-sap-clients.mjs';
import {sapBrandMarkFamily} from './drawsheet-sap-brand-marks.mjs';
import {sapEssentialsFamily} from './drawsheet-sap-essentials.mjs';
import {sapSolutionFamily} from './drawsheet-sap-solution-panels.mjs';
import {sapComponentFrameFamily} from './drawsheet-sap-frames.mjs';
import {sapLegendFamily} from './drawsheet-sap-legends.mjs?v=2';
import {sapTextFamily} from './drawsheet-sap-text.mjs';
import {sapWorkzoneFamily,sapWorkzoneCellFamily} from './drawsheet-sap-workzone.mjs?v=3';
import {sapLabelFamilies} from './drawsheet-sap-labels.mjs';
import {sapGenericFamily} from './drawsheet-sap-generic.mjs';
import {sapServiceFamilies} from './drawsheet-sap-services.mjs';
import {sapAreaFamilies} from './drawsheet-sap-areas.mjs';
import {dataFlowFamily} from './drawsheet-data-flow.mjs';
import {sketchFamily} from './drawsheet-sketches.mjs';
import {umlBehaviorFamily} from './drawsheet-uml-behavior.mjs';
import {umlStructureFamily} from './drawsheet-uml-structure.mjs?v=2';
import {miscImageFamily} from './drawsheet-misc-images.mjs';
import {miscTableFamily,csvTableFamily,sqlTableFamily} from './drawsheet-misc-tables.mjs?v=3';
import {entityTableFamily} from './drawsheet-entity-tables.mjs';
import {entityShapeFamily} from './drawsheet-entity-shapes.mjs';
import {androidDetailFamily} from './drawsheet-mockup-android-details.mjs';
import {androidWidgetFamily} from './drawsheet-mockup-android-widgets.mjs';
import {androidFinalControlFamily} from './drawsheet-mockup-android-final-controls.mjs';
import {androidSpinnerFamily} from './drawsheet-mockup-android-spinners.mjs';
import {androidActionBarFamily} from './drawsheet-mockup-android-action-bars.mjs';
import {androidMenuFamilies} from './drawsheet-mockup-android-menus.mjs';
import {androidProgressFamily} from './drawsheet-mockup-android-progress.mjs';
import {androidSelectionFamily} from './drawsheet-mockup-android-selection.mjs';
import {androidControlFamily} from './drawsheet-mockup-android-controls.mjs';
import {androidDeviceFamily} from './drawsheet-mockup-android-devices.mjs';
import {androidNavigationFamily} from './drawsheet-mockup-android-navigation.mjs';
import {iosIconFamily} from './drawsheet-mockup-ios7-icons.mjs';
import {iosKeyboardFamily} from './drawsheet-mockup-ios7-keyboards.mjs';
import {iosMessageFamily} from './drawsheet-mockup-ios-messages.mjs';
import {iosSearchFamily} from './drawsheet-mockup-ios-search.mjs';
import {iosSegmentedFamily} from './drawsheet-mockup-ios-segmented.mjs';
import {iosStatusFamily} from './drawsheet-mockup-ios-status.mjs';
import {iosBasicControlFamily} from './drawsheet-mockup-ios-basic-controls.mjs';
import {iosWidgetFamily} from './drawsheet-mockup-ios-widgets.mjs?v=2';
import {iosDeviceFrameFamily} from './drawsheet-mockup-ios-device-frames.mjs';
import {iosUtilityFamilies} from './drawsheet-mockup-ios-utilities.mjs';
import {mobileKeyboardFamily} from './drawsheet-mockup-mobile-keyboards.mjs';
import {mobileFrameFamily} from './drawsheet-mockup-mobile-frames.mjs';
import {mobileBackgroundFamily} from './drawsheet-mockup-mobile-backgrounds.mjs';
import {mobileIconFamily} from './drawsheet-mockup-mobile-icons.mjs';
import {mobileLocationFamily} from './drawsheet-mockup-mobile-locations.mjs';
import {mobileBarFamily} from './drawsheet-mockup-mobile-bars.mjs';
import {mobileScreenFamily} from './drawsheet-mockup-mobile-screen.mjs';
import {mobileMediaFamily} from './drawsheet-mockup-mobile-media.mjs';
import {mobileProgressFamily} from './drawsheet-mockup-mobile-progress.mjs';
import {mobileDialogFamily} from './drawsheet-mockup-mobile-dialogs.mjs';
import {mobileToggleFamily} from './drawsheet-mockup-mobile-toggle.mjs';
import {mobileListFamily,mobileButtonGroupFamily} from './drawsheet-mockup-mobile-lists.mjs?v=2';
import {mobileFieldFamily} from './drawsheet-mockup-mobile-fields.mjs';
import {mockupMobileChoiceFamily} from './drawsheet-mockup-mobile-choice.mjs';
import {mockupIndicatorFamily} from './drawsheet-mockup-indicators.mjs';
import {mockupButtonFamilies} from './drawsheet-mockup-buttons.mjs';
import {mockupTextFamilies} from './drawsheet-mockup-text.mjs';
import {mockupCalloutFamily} from './drawsheet-mockup-callouts.mjs';
import {mockupMarkupFamily} from './drawsheet-mockup-markup.mjs';
import {mockupSeriesChartFamily} from './drawsheet-mockup-series.mjs';
import {mockupGanttFamily} from './drawsheet-mockup-gantt.mjs';
import {mockupPointChartFamily} from './drawsheet-mockup-point-charts.mjs';
import {mockupChartFamily} from './drawsheet-mockup-charts.mjs';
import {mockupMapFamily} from './drawsheet-mockup-map.mjs';
import {mockupStepsFamily} from './drawsheet-mockup-steps.mjs';
import {mockupScrollbarFamily} from './drawsheet-mockup-scrollbars.mjs';
import {mockupPageFamily} from './drawsheet-mockup-pages.mjs';
import {mockupVideoFamily} from './drawsheet-mockup-video.mjs';
import {mockupDialogFamily} from './drawsheet-mockup-dialogs.mjs';
import {mockupGroupFamily} from './drawsheet-mockup-groups.mjs';
import {mockupTabFamilies} from './drawsheet-mockup-tabs.mjs';
import {mockupInputFamily} from './drawsheet-mockup-inputs.mjs';
import {ciscoNetworkingFamilies} from './drawsheet-cisco-networking.mjs?v=30';
import {alibabaCloudRows} from './drawsheet-alibaba-cloud.mjs?v=31';
import {aws17Families} from './drawsheet-aws17-services.mjs?v=32';
import {aws17Infrastructure} from './drawsheet-aws17-infrastructure.mjs?v=33';
import {aws17Tools} from './drawsheet-aws17-tools.mjs?v=34';
import {aws17Operations} from './drawsheet-aws17-operations.mjs?v=35';
import {aws17Platform} from './drawsheet-aws17-platform.mjs?v=36';
import {azureFamilies} from './drawsheet-azure.mjs';
import {microsoftCaeFamilies} from './drawsheet-microsoft-cae.mjs';
import {sm1223} from './electrocad-plc.mjs?v=25';
import {switchgear} from './electrocad-switchgear.mjs?v=2';
import {omronEncoderCatalog,hbkLoadCellCatalog,encoderGridTerminalPosition,loadCellBridgeGridLeads} from './electrocad-sensors.mjs?v=1';
import {festoValveCatalog,festoValveGridLeads} from './electrocad-festo.mjs?v=1';
import {physicalMotors} from './electrocad-motors.mjs?v=1';
import {physicalConnectors} from './electrocad-connectors.mjs?v=1';
import {physicalMeasurements} from './electrocad-measurements.mjs?v=2';
import {controlTransformer} from './electrocad-transformer.mjs?v=1';
import {finderRelay} from './electrocad-relay.mjs?v=1';
import {panelHardware,panelDrawing} from './electrocad-panel.mjs?v=1';
import {hydraulicDevices} from './electrocad-hydraulics.mjs?v=1';
import {electroCadImportProfiles} from './electrocad-import-profiles.mjs';
import {spsTerminals} from './sps-terminals.mjs?v=26';
import {siemensG2Controllers} from './sps-siemens-g2.mjs?v=1';
import {siemensG2Modules} from './sps-siemens-g2-modules.mjs?v=1';
import {hmiPanels} from './sps-hmi-panels.mjs?v=1';
import {throughWagoTerminals} from './eplan-wago-through-terminals.mjs';
import {schneiderControls} from './eplan-schneider-controls.mjs?v=caeb0ac68c80c5b2';
import {siemensSwitchgear} from './eplan-siemens-switchgear.mjs?v=2';
import {isolatorPressure} from './eplan-isolator-pressure.mjs';
import {motorSwitchgear} from './eplan-siemens-motor-switchgear.mjs';
import {phoenixElectronicBreaker} from './eplan-phoenix-electronic-breaker.mjs';
import {panelAccessories} from './eplan-panel-accessories.mjs';
import {stackableWagoPcbTerminals} from './eplan-wago-pcb-stackable.mjs';
import {wagoPcbTerminals} from './eplan-wago-pcb-terminals.mjs';
import {eplanWagoCables} from './eplan-wago-cables.mjs';
import {eplanWagoMcsConnectors} from './eplan-wago-mcs-connectors.mjs';
import {wagoWinstaConnectors} from './eplan-wago-winsta-connectors.mjs';
import {eplanWagoRelays} from './eplan-wago-relays.mjs';
import {eplanWagoBreakers} from './eplan-wago-breakers.mjs';
import {eplanWagoSupplies} from './eplan-wago-supplies.mjs';
import {eplanWagoDigitalIo} from './eplan-wago-digital-io.mjs';
import {mappedWagoTerminals} from './eplan-wago-mapped-terminals.mjs';
import {eplanParts,eplanFeedThrough,eplanAlternateViews,eplanCableViews,eplanCompactTerminations} from './eplan-mapped-components.mjs?v=31';
import {siprotec7sj82} from './eplan-siprotec-7sj82.mjs';
import {wagoPfc200} from './eplan-wago-pfc200.mjs';
import {registerEplanSymbols} from './eplan-symbol-components.mjs?v=5';
import {powerLabEatonPvFuses} from './powerlab-eaton-pv-fuses.mjs';
import {powerLabSpacialEnclosures} from './powerlab-spacial-enclosures.mjs';
import {powerLabLappCables} from './powerlab-lapp-cables.mjs';
import {powerLabTransformers} from './powerlab-transformers.mjs';
import {powerLabResidualAndSwitches} from './powerlab-residual-and-switches.mjs';
import {powerLabMotorBreakers} from './powerlab-motor-breakers.mjs';
import {powerLabMiniatureBreakers} from './powerlab-miniature-breakers.mjs';
import {powerLabContactors} from './powerlab-contactors.mjs';
import {powerLabHeaters} from './powerlab-heaters.mjs';
import {powerLabMeters} from './powerlab-energy-meters.mjs';
import {powerLabAltivarDrives} from './powerlab-altivar-drives.mjs';
import {powerLabEvlink} from './powerlab-evlink.mjs';
import {powerLabApcUps} from './powerlab-apc-ups.mjs';
import {powerLabLinergy} from './powerlab-linergy.mjs';
import {powerLabPeTerminals} from './powerlab-pe-terminals.mjs';
import {powerLabDcSources} from './powerlab-dc-sources.mjs';
import {powerLabInverters} from './powerlab-inverters.mjs';
import {powerLabDownlights} from './powerlab-downlights.mjs';
import {powerLabPhaseRelays} from './powerlab-phase-relays.mjs';
import {powerLabWegMotors} from './powerlab-weg-motors.mjs';
import {powerLabStamford} from './powerlab-stamford.mjs';
import {powerLabRevision,powerLabFeedThrough} from './powerlab-terminals.mjs?v=28';
const sourceParts={...coilcraftParts,[sm1223.id]:sm1223};
// ElectroCAD modeledCatalog.ts PLC I/O family.
{
 const pins=['I0','I1','Q0','Q1','COM','AI0 raw','AI1 raw'];
 const ids=['in-0','in-1','out-0','out-1','common','ai-0','ai-1'];
 const points=[[-60,-40],[-60,-20],[60,-20],[60,0],[0,60],[-60,20],[-60,40]];
 const terminals=ids.map((id,i)=>({id,label:pins[i],kind:'control',direction:i===4?'bidirectional':i===2||i===3?'output':'input'}));
 const path='M -25 -49 H 25 V 49 H -25 Z M 0 -49 V 49 M -25 0 H 0 M -60 -40 H -25 M -60 -20 H -25 M -60 20 H -25 M -60 40 H -25 M 25 -20 H 60 M 25 0 H 60 M 0 49 V 60';
 for(let variant=1;variant<=35;variant++){
   const index=String(variant).padStart(2,'0'),key='electrocad:iec.plc-digital-io.'+index;
   const nominalVoltageV=[24,48,110,230,400,480][(variant-1)%6],ratedCurrentA=Number((1.6+variant*2.5).toFixed(1));
   const channelCount=4+((variant-1)%8)*2;
   const name=`PLC digital I/O module · ${nominalVoltageV}V/${Math.round(ratedCurrentA)}A`;
   const choice={type:'choice',default:'false',choices:{false:'Off',true:'On'}};
   sourceParts[key]={
     source:'AdigunElectroCAD',discipline:'PLC',category:'PLC & I/O',family:'Modeled I/O modules',
     model:name,short:'I/O '+index,prefix:'PLC',modelId:'catalog-plc-digital-io',pins,terminals,
     fields:{nominalVoltageV:{type:'number',default:nominalVoltageV},ratedCurrentA:{type:'number',default:ratedCurrentA},
       inputA:{...choice,label:'I0'},inputB:{...choice,label:'I1'},output:{...choice,label:'Q0'},output1:{...choice,label:'Q1'},
       analogInput0:{type:'number',default:0,label:'AI0 manual raw value'},analogInput1:{type:'number',default:0,label:'AI1 manual raw value'},
       requireWiredAi0:{...choice,label:'Require wired AI0'},requireWiredAi1:{...choice,label:'Require wired AI1'},
       program:{type:'string',default:'',label:'PLC instruction list',multiline:true}},
     specifications:{nominalVoltageV,ratedCurrentA,channelCount},evidence:['IEC 61131-2'],
     labels:[['I',-12,-11],['AI',-12,18],['Q',12,4],...points.map(([x,y],i)=>[pins[i],x,y+(i===4?14:-6)])],
     previewBounds:'-88 -60 166 142',documentation:'A PLC instruction list can set Q0 and Q1. With an empty program, the outputs use their configured states.'
   };
   parts[key]=[name,'',path,points];
 }
}
// ElectroCAD modeledCatalog.ts circuit breaker family.
for(let variant=1;variant<=40;variant++){
 const index=String(variant).padStart(2,'0'),key='electrocad:iec.circuit-breaker.'+index;
 const nominalVoltageV=[24,48,110,230,400,480][(variant-1)%6],ratedCurrentA=Number((1.6+variant*2.5).toFixed(1));
 const poles=variant%4===0?4:3,breakingCapacityKa=6+variant;
 const xs=poles===4?[-60,-20,20,60]:[-40,0,40];
 const points=[...xs.slice(0,3).map(x=>[x,-60]),...xs.slice(0,3).map(x=>[x,60])];
 const pins=['L1','L2','L3','T1','T2','T3'],ids=['l1-in','l2-in','l3-in','l1-out','l2-out','l3-out'];
 const wiring=[[0,3],[1,4],[2,5]];
 if(poles===4){points.push([60,-60],[60,60]);pins.push('N','N');ids.push('n-in','n-out');wiring.push([6,7]);}
 points.push([80,0]);pins.push('Q CLOSED');ids.push('aux-closed');
 const name=`Circuit breaker · ${nominalVoltageV}V/${Math.round(ratedCurrentA)}A`;
 sourceParts[key]={
   source:'AdigunElectroCAD',discipline:'Electrical',category:'Circuit Breakers',family:'Modeled circuit breakers',
   model:name,short:poles+'P · '+index,prefix:'Q',modelId:'catalog-circuit-breaker',pins,
   terminals:ids.map((id,i)=>({id,label:pins[i],kind:id==='aux-closed'?'control':'power',direction:id.endsWith('-in')?'input':'output'})),
   fields:{nominalVoltageV:{type:'number',default:nominalVoltageV},ratedCurrentA:{type:'number',default:ratedCurrentA},
     breakingCapacityKa:{type:'number',default:breakingCapacityKa},closed:{type:'choice',default:'false',choices:{false:'Open',true:'Closed'}}},
   specifications:{nominalVoltageV,ratedCurrentA,breakingCapacityKa,poles},evidence:['IEC 60947-2'],
   wiring,knife:{open:xs.map(x=>`M ${x} -12 L ${x+9} 2`).join(' '),closed:xs.map(x=>`M ${x} -12 V 8`).join(' ')},
   dashedPath:`M ${xs[0]} -7 H ${xs.at(-1)} M ${xs.at(-1)+12} 0 H 80`,
   labels:points.map(([x,y],i)=>[pins[i],x,y>0?y+14:y-8]),previewBounds:'-78 -79 195 162',
   documentation:'The configured contact state controls independent pole continuity and the Boolean status output.'
 };
 parts[key]=[name,'',xs.map(x=>`M ${x} -60 V -12 M ${x} 8 V 60`).join(' '),points];
}
// ElectroCAD modeledCatalog.ts interface relay family.
for(let variant=1;variant<=45;variant++){
 const index=String(variant).padStart(2,'0'),key='electrocad:iec.interface-relay.'+index;
 const nominalVoltageV=[24,48,110,230,400,480][(variant-1)%6],ratedCurrentA=Number((1.6+variant*2.5).toFixed(1));
 const coilVoltageV=[12,24,48,110][(variant-1)%4],changeoverContacts=1+(variant-1)%3;
 const name=`Interface relay · ${nominalVoltageV}V/${Math.round(ratedCurrentA)}A`;
 const pins=['A1','A2'],points=[[-60,-20],[-60,20]],released=[],energized=[];
 let body='M -43 -24 H -34 V 24 H -43 Z M -40 -8 q 5 4 0 8 q -5 4 0 8 M -60 -20 H -43 M -60 20 H -43';
 const contactPaths={released:'',energized:''};
 for(let pole=0;pole<changeoverContacts;pole++){
   const x=pole*60,start=pins.length;
   pins.push(...['1','2','4'].map(n=>String(pole+1)+n));
   points.push([x+20,-40],[x,40],[x+40,40]);
   released.push([start,start+1]);
   energized.push([start,start+2]);
   body+=` M ${x+20} -40 V -2 M ${x} 40 V 17 H ${x+5} M ${x+40} 40 V 17 H ${x+35}`;
   contactPaths.released+=` M ${x+20} -2 L ${x+5} 17`;
   contactPaths.energized+=` M ${x+20} -2 L ${x+35} 17`;
 }
 const ratings={nominalVoltageV,ratedCurrentA,coilVoltageV,changeoverContacts};
 sourceParts[key]={
   source:'AdigunElectroCAD',discipline:'Electrical',category:'Relays',family:'Interface relays',
   model:name,short:changeoverContacts+' CO · '+index,prefix:'K',modelId:'catalog-interface-relay',pins,
   terminals:pins.map(label=>({id:label.toLowerCase(),label,kind:'control',direction:'bidirectional'})),
   specifications:ratings,evidence:['IEC 61810-1'],
   fields:{...Object.fromEntries(Object.entries(ratings).filter(([key])=>key!=='changeoverContacts').map(([key,value])=>[key,{type:'number',default:value}])),
     energized:{type:'choice',default:'false',choices:{false:'Released',true:'Energized'}}},
   switchedContacts:{released,energized},contactPaths,
   labels:points.map(([x,y],i)=>[pins[i],x,y+(y===40?13:-7)]),
   previewBounds:`-75 -54 ${points.at(-1)[0]+88} 115`,
   documentation:'Each changeover pole is independent. The modeled coil uses nominal voltage magnitude or the configured state when unwired.'
 };
 parts[key]=[name,'',body,points];
}
// ElectroCAD modeledCatalog.ts inductive proximity sensor family.
{
 const points=[[-60,-20],[60,0],[-60,20]];
 const terminals=[
   {id:'supply',label:'+24V',kind:'control',direction:'input'},
   {id:'signal',label:'SIG',kind:'control',direction:'output'},
   {id:'common',label:'0V',kind:'control',direction:'bidirectional'}
 ];
 const path='M -21 -26 H 21 Q 24 -26 24 -23 V 23 Q 24 26 21 26 H -21 Q -24 26 -24 23 V -23 Q -24 -26 -21 -26 Z M -60 -20 H -24 M 60 0 H 24 M -60 20 H -24 M -4 -6 Q 5 0 -4 6 M 3 -10 Q 17 0 3 10';
 for(let variant=1;variant<=35;variant++){
   const index=String(variant).padStart(2,'0'),key='electrocad:iec.proximity-sensor.'+index;
   const nominalVoltageV=[24,48,110,230,400,480][(variant-1)%6],ratedCurrentA=Number((1.6+variant*2.5).toFixed(1));
   const outputType=variant%2?'PNP':'NPN',sensingDistanceMm=2+variant*2;
   const name=`Proximity sensor · ${nominalVoltageV}V/${Math.round(ratedCurrentA)}A`;
   sourceParts[key]={
     source:'AdigunElectroCAD',discipline:'Electrical',category:'Sensors',family:'Proximity sensors',
     model:name,short:outputType+' '+index,prefix:'B',modelId:'catalog-proximity-sensor',
     terminals,pins:terminals.map(t=>t.label),specifications:{nominalVoltageV,ratedCurrentA,sensingDistanceMm,outputType},
     fields:{nominalVoltageV:{type:'number',default:nominalVoltageV},ratedCurrentA:{type:'number',default:ratedCurrentA},
       sensingDistanceMm:{type:'number',default:sensingDistanceMm},outputType:{type:'choice',default:outputType,choices:{PNP:'PNP',NPN:'NPN'}},
       detected:{type:'choice',default:'false',choices:{false:'No',true:'Yes'}}},
     evidence:['IEC 60947-5-2'],circles:[[-13,0,3]],labels:[['+24V',-46,-29],['SIG',47,-8],['0V',-46,33]],previewBounds:'-75 -39 150 82',
     documentation:'The configured detection state drives a simulated Boolean output at SIG.'
   };
   parts[key]=[name,'',path,points];
 }
}
// ElectroCAD modeledCatalog.ts three-phase AC supply family.
{
 const points=[[-40,40],[0,40],[40,40],[60,0]],pins=['L1','L2','L3','PE'];
 const terminals=pins.map((label,i)=>({id:i===3?'pe':label.toLowerCase()+'-out',label,
   kind:i===3?'protective-earth':'power',direction:i===3?'bidirectional':'output'}));
 for(let variant=1;variant<=32;variant++){
   const index=String(variant).padStart(2,'0'),key='electrocad:iec.ac-supply.'+index;
   const nominalVoltageV=[24,48,110,230,400,480][(variant-1)%6],ratedCurrentA=Number((1.6+variant*2.5).toFixed(1));
   const frequencyHz=variant%2?50:60,name=`AC supply · ${nominalVoltageV}V/${Math.round(ratedCurrentA)}A`;
   sourceParts[key]={
     source:'AdigunElectroCAD',discipline:'Electrical',category:'Power Supply',family:'AC supplies',
     model:name,short:nominalVoltageV+' V · '+index,prefix:'X',modelId:'catalog-ac-supply',pins,terminals,
     specifications:{nominalVoltageV,ratedCurrentA,frequencyHz,outputEnabled:true},evidence:['IEC 60038'],
     fields:{nominalVoltageV:{type:'number',default:nominalVoltageV,label:'Line-to-line voltage (V RMS)'},
       ratedCurrentA:{type:'number',default:ratedCurrentA},frequencyHz:{type:'number',default:frequencyHz},
       outputEnabled:{type:'choice',default:'true',choices:{true:'Enabled',false:'Disabled'}}},
     labels:[['3~',0,4],...points.map(([x,y],i)=>[pins[i],x,y+14])],previewBounds:'-64 -24 138 88',
     documentation:'Ideal balanced three-phase output. Rated current is a catalog setting.'
   };
   parts[key]=[name,'','M -46 -12 H 46 V 12 H -46 Z M -40 40 V 12 M 0 40 V 12 M 40 40 V 12 M 60 0 H 46',points];
 }
}
// ElectroCAD modeledCatalog.ts three-pole fuse switch family.
{
 const xs=[-40,0,40],points=[...xs.map(x=>[x,-60]),...xs.map(x=>[x,60])];
 const pins=['L1','L2','L3','T1','T2','T3'];
 const terminals=pins.map((label,i)=>({id:'l'+(i%3+1)+(i<3?'-in':'-out'),label,kind:'power',direction:i<3?'input':'output'}));
 const art=xs.map(x=>`M ${x} -60 V -10 M ${x} 10 V 60 M ${x-5} -10 H ${x+5} V 10 H ${x-5} Z`).join(' ');
 for(let variant=1;variant<=35;variant++){
   const index=String(variant).padStart(2,'0'),key='electrocad:iec.fuse-switch.'+index;
   const nominalVoltageV=[24,48,110,230,400,480][(variant-1)%6],ratedCurrentA=Number((1.6+variant*2.5).toFixed(1));
   const settings={nominalVoltageV,ratedCurrentA,loadCurrentA:0,fuseHealthy:true,fuseL1Open:false,fuseL2Open:false,fuseL3Open:false};
   const name=`Fuse switch · ${nominalVoltageV}V/${Math.round(ratedCurrentA)}A`;
   sourceParts[key]={
     source:'AdigunElectroCAD',discipline:'Electrical',category:'Protection Devices',family:'Fuse switches',
     model:name,short:'Fuse '+index,prefix:'F',modelId:'catalog-fuse-switch',pins,terminals,
     specifications:settings,evidence:['IEC 60269'],
     fields:Object.fromEntries(Object.entries(settings).map(([key,value])=>[key,typeof value==='boolean'
       ?{type:'choice',default:String(value),choices:{false:'No',true:'Yes'}}:{type:'number',default:value}])),
     labels:points.map(([x,y],i)=>[pins[i],x,y+(i<3?-8:14)]),previewBounds:'-60 -78 120 160',
     documentation:'Open poles interrupt continuity independently. The configured load is compared with the rated current.'
   };
   parts[key]=[name,'',art,points];
 }
}
// ElectroCAD modeledCatalog.ts variable-frequency drive family.
{
 const points=[[-60,-20],[-60,0],[-60,20],[60,-20],[60,0],[60,20],[0,40]];
 const pins=['L1','L2','L3','U/T1','V/T2','W/T3','PE'];
 const terminals=['l1-in','l2-in','l3-in','u1','v1','w1','pe'].map((id,i)=>({
   id,label:pins[i],kind:i===6?'protective-earth':'power',direction:i===6?'bidirectional':i<3?'input':'output'
 }));
 const path='M -28 -22 H 28 Q 30 -22 30 -20 V 20 Q 30 22 28 22 H -28 Q -30 22 -30 20 V -20 Q -30 -22 -28 -22 Z M 0 -17 V 17 M -60 -20 H -30 M -60 0 H -30 M -60 20 H -30 M 30 -20 H 60 M 30 0 H 60 M 30 20 H 60 M 0 22 V 40';
 for(let variant=1;variant<=32;variant++){
   const index=String(variant).padStart(2,'0'),key='electrocad:iec.variable-frequency-drive.'+index;
   const nominalVoltageV=[24,48,110,230,400,480][(variant-1)%6],ratedCurrentA=Number((1.6+variant*2.5).toFixed(1));
   const settings={nominalVoltageV,ratedCurrentA,enabled:false,commandHz:0,
     maximumFrequencyHz:50+((variant-1)%4)*10,ratedPowerKw:Number((0.37+variant*1.1).toFixed(2))};
   const name=`Variable-frequency drive · ${nominalVoltageV}V/${Math.round(ratedCurrentA)}A`;
   sourceParts[key]={
     source:'AdigunElectroCAD',discipline:'Electrical',category:'Drives & Power Electronics',family:'Variable-frequency drives',
     model:name,short:'VFD '+index,prefix:'U',modelId:'catalog-variable-frequency-drive',pins,terminals,
     specifications:settings,evidence:['IEC 61800-5-1'],
     fields:Object.fromEntries(Object.entries(settings).map(([key,value])=>[key,typeof value==='boolean'
       ?{type:'choice',default:String(value),choices:{false:'Disabled',true:'Enabled'}}:{type:'number',default:value}])),
     labels:[['~',-15,5],['f',15,5],...points.map(([x,y],i)=>[pins[i],x===0?0:Math.sign(x)*47,y+(i===6?14:-6)])],
     previewBounds:'-75 -37 150 99',documentation:'The model calculates output frequency. Wired input requires a complete three-phase source.'
   };
   parts[key]=[name,'',path,points];
 }
}
// ElectroCAD modeledCatalog.ts solenoid actuator family.
for(let variant=1;variant<=35;variant++){
 const index=String(variant).padStart(2,'0'),key='electrocad:iec.solenoid-actuator.'+index;
 const nominalVoltageV=[24,48,110,230,400,480][(variant-1)%6];
 const ratedCurrentA=Number((1.6+variant*2.5).toFixed(1)),strokeMm=5+variant*2,returnSpring=variant%2===0;
 const name=`Solenoid actuator · ${nominalVoltageV}V/${Math.round(ratedCurrentA)}A`;
 const choice=value=>({type:'choice',default:String(value),choices:{false:'No',true:'Yes'}});
 const pins=['A1','A2'];
 sourceParts[key]={
   source:'AdigunElectroCAD',discipline:'Electrical',category:'Industrial Loads & Actuators',family:'Solenoid actuators',
   model:name,short:strokeMm+' mm',prefix:'Y',modelId:'catalog-solenoid-actuator',pins,
   terminals:pins.map(label=>({id:label.toLowerCase(),label,kind:'control',direction:'bidirectional'})),
   fields:{nominalVoltageV:{type:'number',default:nominalVoltageV},ratedCurrentA:{type:'number',default:ratedCurrentA},
     energized:choice(false),strokeMm:{type:'number',default:strokeMm},returnSpring:choice(returnSpring)},
   specifications:{nominalVoltageV,ratedCurrentA,strokeMm,returnSpring},evidence:['IEC 60204-1'],
   labels:[['A1',-60,-68],['A2',-60,74]],previewBounds:'-76 -80 131 163',
   documentation:'With wiring, the coil follows an ideal control supply at the configured nominal voltage. Unwired coils use the configured energized state.'
 };
 parts[key]=[name,'','M -60 -60 H -40 V -12 H -24 M -60 60 H -40 V 12 H -24 M -22 -17 H -2 Q 0 -17 0 -15 V 15 Q 0 17 -2 17 H -22 Q -24 17 -24 15 V -15 Q -24 -17 -22 -17 Z M -20 -10 q 16 5 0 10 q -16 5 0 10',[[-60,-60],[-60,60]]];
}
// ElectroCAD modeledCatalog.ts panel meter family.
{
 const kinds=['Voltage','Current','Power','Frequency'];
 const points=[[-60,-20],[60,0],[-60,20]];
 const terminals=[
   {id:'supply',label:'+24V',kind:'control',direction:'input'},
   {id:'signal',label:'MEAS',kind:'control',direction:'input'},
   {id:'common',label:'0V',kind:'control',direction:'bidirectional'}
 ];
 for(let variant=1;variant<=25;variant++){
   const index=String(variant).padStart(2,'0'),key='electrocad:iec.panel-meter.'+index;
   const nominalVoltageV=[24,48,110,230,400,480][(variant-1)%6],ratedCurrentA=Number((1.6+variant*2.5).toFixed(1));
   const measurementKind=kinds[(variant-1)%4],scaleMaximum=10*variant;
   const name=`Panel meter · ${nominalVoltageV}V/${Math.round(ratedCurrentA)}A`;
   sourceParts[key]={
     source:'AdigunElectroCAD',discipline:'Electrical',category:'Measuring & Indication',family:'Panel meters',
     model:name,short:measurementKind+' '+index,prefix:'P',modelId:'catalog-panel-meter',
     terminals,pins:terminals.map(t=>t.label),specifications:{nominalVoltageV,ratedCurrentA,measurementKind,scaleMaximum},
     fields:{nominalVoltageV:{type:'number',default:nominalVoltageV},ratedCurrentA:{type:'number',default:ratedCurrentA},
       measuredValue:{type:'number',default:0},scaleMaximum:{type:'number',default:scaleMaximum},
       measurementKind:{type:'choice',default:measurementKind,choices:Object.fromEntries(kinds.map(k=>[k,k]))},
       requireWiredInput:{type:'choice',default:'false',choices:{false:'No',true:'Yes'}}},
     evidence:['IEC 61557'],circles:[[0,0,22],[0,5,2]],
     labels:[['+24V',-45,-28],['MEAS',44,-8],['0V',-46,33]],previewBounds:'-74 -40 148 83'
   };
   parts[key]=[name,'','M -60 -20 H -9.165 M 60 0 H 22 M -60 20 H -9.165 M -13 9 A 16 16 0 0 1 13 9',points];
 }
}
// ElectroCAD modeledCatalog.ts feed-through terminal family.
for(let variant=1;variant<=35;variant++){
 const index=String(variant).padStart(2,'0'),key='electrocad:iec.feed-through-terminal.'+index;
 const nominalVoltageV=[24,48,110,230,400,480][(variant-1)%6];
 const ratedCurrentA=Number((1.6+variant*2.5).toFixed(1)),conductorAreaMm2=0.5+variant*0.5;
 const name=`Feed-through terminal · ${nominalVoltageV}V/${Math.round(ratedCurrentA)}A`;
 const pins=['1','2'];
 sourceParts[key]={
   source:'AdigunElectroCAD',discipline:'Electrical',category:'Terminal Blocks',family:'Feed-through terminals',
   model:name,short:conductorAreaMm2+' mm²',prefix:'X',modelId:'catalog-feed-through-terminal',pins,
   terminals:pins.map(label=>({id:label,label,kind:'control',direction:'bidirectional'})),
   fields:{nominalVoltageV:{type:'number',default:nominalVoltageV},ratedCurrentA:{type:'number',default:ratedCurrentA},
     conductorAreaMm2:{type:'number',default:conductorAreaMm2,label:'Conductor area (mm²)'},
     continuityClosed:{type:'choice',default:'true',choices:{true:'Connected',false:'Open'}}},
   specifications:{nominalVoltageV,ratedCurrentA,conductorAreaMm2},evidence:['IEC 60947-7-1'],
   wiring:[[0,1]],knife:{closed:'M -22 0 H 22',open:'M -22 0 H -4 M 4 0 H 22'},
   circles:[[0,-7,3]],labels:[['1',-46,-8],['2',46,-8]],previewBounds:'-74 -25 148 50'
 };
 parts[key]=[name,'','M -60 0 H -22 M 22 0 H 60 M -20 -15 H 20 Q 22 -15 22 -13 V 13 Q 22 15 20 15 H -20 Q -22 15 -22 13 V -13 Q -22 -15 -20 -15 Z',[[-60,0],[60,0]]];
}
// ElectroCAD modeledCatalog.ts maintained selector switch family.
for(let variant=1;variant<=35;variant++){
 const index=String(variant).padStart(2,'0'),key='electrocad:iec.selector-switch.'+index;
 const nc=variant%2===0,pins=nc?['21','22']:['13','14'];
 const voltage=[24,48,110,230,400,480][(variant-1)%6],current=Number((1.6+variant*2.5).toFixed(1));
 const name=`Selector switch · ${voltage}V/${Math.round(current)}A`;
 sourceParts[key]={
   source:'AdigunElectroCAD',discipline:'Electrical',category:'Switches & Pushbuttons',family:'Selector switches',
   model:name,short:(nc?'NC ':'NO ')+index,prefix:'S',modelId:'catalog-selector-switch',pins,
   terminals:pins.map(label=>({id:label,label,kind:'control',direction:'bidirectional'})),
   specifications:{contactForm:nc?'NC':'NO',nominalVoltageV:voltage,ratedCurrentA:current},evidence:['IEC 60947-5-1'],
   fields:{nominalVoltageV:{type:'number',default:voltage},ratedCurrentA:{type:'number',default:current},
     positions:{type:'choice',default:'2',choices:{2:'2',3:'3',4:'4'}},
     closed:{type:'choice',default:String(nc),choices:{false:'Open',true:'Closed'}}},
   wiring:[[0,1]],knife:{open:'M -12 0 L 4 -11',closed:'M -12 0 H 12'},
   circles:[[0,-16,4]],labels:[[pins[0],-46,-8],[pins[1],46,-8]],previewBounds:'-74 -43 148 68'
 };
 parts[key]=[name,'','M -60 0 H -12 M 12 0 H 60 M 0 -16 V -27',[[-60,0],[60,0]]];
}
// ElectroCAD modeledCatalog.ts on-delay timer family.
{
 const points=[[-60,-20],[-60,20],[0,40],[60,-20],[60,20]];
 const pins=['A1','A2','15','16','18'];
 const terminals=pins.map(label=>({id:label.toLowerCase(),label,kind:'control',direction:'bidirectional'}));
 const path='M -60 -20 H -38 M -60 20 H -38 M -36 -24 H -24 Q -22 -24 -22 -22 V 22 Q -22 24 -24 24 H -36 Q -38 24 -38 22 V -22 Q -38 -24 -36 -24 Z M -35 -9 q 10 4 0 8 q -10 4 0 8 M -1 -10 V -16 M -1 -10 L 5 -7 M 0 40 V 5 H 8 M 60 -20 H 24 M 60 20 H 24';
 for(let variant=1;variant<=32;variant++){
   const index=String(variant).padStart(2,'0'),key='electrocad:iec.on-delay-timer.'+index;
   const settings={nominalVoltageV:[24,48,110,230,400,480][(variant-1)%6],ratedCurrentA:Number((1.6+variant*2.5).toFixed(1)),
     energized:false,elapsedSeconds:0,delaySeconds:Number((0.1+variant*0.4).toFixed(1))};
   const name=`On-delay timer · ${settings.nominalVoltageV}V/${Math.round(settings.ratedCurrentA)}A`;
   sourceParts[key]={
     source:'AdigunElectroCAD',discipline:'Electrical',category:'Timers & Counters',family:'On-delay timers',
     model:name,short:'TON '+index,prefix:'KT',modelId:'catalog-on-delay-timer',terminals,pins,
     specifications:settings,evidence:['IEC 61812-1'],fields:Object.fromEntries(Object.entries(settings).map(([key,value])=>[key,
       typeof value==='boolean'?{type:'choice',default:String(value),choices:{false:'Off',true:'On'}}:{type:'number',default:value}])),
     switchedContacts:{released:[[2,3]],energized:[[2,4]]},contactStateProperty:'timed',
     contactPaths:{released:'M 8 5 L 24 -20',energized:'M 8 5 L 24 20'},circles:[[-1,-10,11]],
     labels:[['A1',-46,-27],['A2',-46,14],['15',0,54],['16',47,-27],['18',47,14]],previewBounds:'-74 -38 148 100',
     documentation:'The contact changes over when the configured coil is energized and elapsed time reaches the delay.'
   };
   parts[key]=[name,'',path,points];
 }
}
// ElectroCAD grid dual-channel monitoring relay.
{
 const key='electrocad:safety.dual-relay',name='Safety relay (dual channel)';
 const settings={channelAClosed:true,channelBClosed:true,reset:false};
 const terminals=[
   {id:'in-a',label:'IN A',kind:'control',direction:'input'},
   {id:'in-b',label:'IN B',kind:'control',direction:'input'},
   {id:'out',label:'OUT',kind:'control',direction:'output'},
   {id:'common',label:'COM',kind:'control',direction:'bidirectional'},
   {id:'reset',label:'RESET',kind:'control',direction:'input'}
 ];
 sourceParts[key]={
   source:'AdigunElectroCAD',discipline:'Electrical',category:'Safety & Monitoring Devices',family:'Safety relays',
   model:name,short:'Dual relay',prefix:'SR',modelId:'safety-dual-relay',terminals,pins:terminals.map(t=>t.label),
   fields:Object.fromEntries(Object.entries(settings).map(([key,value])=>[key,{type:'choice',default:String(value),choices:{false:'No',true:'Yes'}}])),
   specifications:settings,evidence:['IEC 62061'],
   labels:[['2 CH',0,-5],['IN A',-49,-26],['IN B',-49,-6],['RESET',-49,14],['OUT',47,-7],['COM',0,54]],
   previewBounds:'-79 -44 157 106',
   documentation:'Compatible Boolean signals on IN A, IN B, and RESET override the corresponding Properties controls. OUT reports the simulated relay state.'
 };
 parts[key]=[name,'','M -28 -36 H 28 Q 32 -36 32 -32 V 24 Q 32 28 28 28 H -28 Q -32 28 -32 24 V -32 Q -32 -36 -28 -36 Z M -60 -20 H -32 M -60 0 H -32 M -60 20 H -32 M 32 0 H 60 M 0 40 V 28',[[-60,-20],[-60,0],[60,0],[0,40],[-60,20]]];
}
// ElectroCAD grid monitoring symbols and functional catalog.
for(const [id,name,short,prefix,settings,art,standard] of [
 ['light-curtain','Light curtain','Curtain','LC',{interrupted:false},
   'M -18 -16 V 16 M 18 -16 V 16 M -13 -8 H 13 M -13 0 H 13 M -13 8 H 13','IEC 61496-1'],
 ['pull-cord','Pull cord switch','Pull cord','PS',{pulled:false},
   'M -28 -8 H 18 M 8 -8 V 12 M 0 12 H 16','ISO 13850'],
 ['zero-speed','Zero speed switch','Zero speed','ZS',{rpm:0,thresholdRpm:5},'','IEC 61800-5-2'],
 ['earth-leakage','Earth leakage relay','Earth leakage','EL',{residualMilliamp:12,settingMilliamp:30},
   'M 0 8 V 16 M -9 16 H 9 M -5 20 H 5','IEC 60947-2']
]){
 const key='electrocad:safety.'+id,zeroSpeed=id==='zero-speed';
 const terminals=[
   {id:'in',label:'IN',kind:'control',direction:'input'},
   {id:'out',label:'OUT',kind:'control',direction:'output'},
   {id:'common',label:'COM',kind:'control',direction:'bidirectional'}
 ];
 sourceParts[key]={
   source:'AdigunElectroCAD',discipline:'Electrical',category:'Safety & Monitoring Devices',family:'Monitoring switches',
   model:name,short,prefix,modelId:'safety-'+id,terminals,pins:terminals.map(t=>t.label),
   fields:Object.fromEntries(Object.entries(settings).map(([key,value])=>[key,typeof value==='number'
     ?{type:'number',default:value}:{type:'choice',default:String(value),choices:{false:'No',true:'Yes'}}])),
   specifications:settings,evidence:[standard],circles:zeroSpeed?[[0,0,15]]:id==='earth-leakage'?[[0,-3,11]]:[],
   labels:[...(zeroSpeed?[['0',0,5]]:[]),['IN',-46,-7],['OUT',46,-7],['COM',0,54]],previewBounds:'-74 -31 148 93'
 };
 const housing='M -29 -20 H 29 Q 31 -20 31 -18 V 22 Q 31 24 29 24 H -29 Q -31 24 -31 22 V -18 Q -31 -20 -29 -20 Z M -60 0 H -31 M 31 0 H 60 M 0 40 V 24';
 parts[key]=[name,'',housing+' '+art,[[-60,0],[60,0],[0,40]]];
}
{
 const key='electrocad:safety.phase-failure',name='Phase failure relay';
 const settings={l1:true,l2:true,l3:true,requireWiredPhases:false};
 const terminals=['L1','L2','L3','PE'].map(label=>({
   id:label.toLowerCase(),label,kind:label==='PE'?'protective-earth':'power',direction:'bidirectional'
 }));
 sourceParts[key]={
   source:'AdigunElectroCAD',discipline:'Electrical',category:'Safety & Monitoring Devices',family:'Monitoring switches',
   model:name,short:'Phase relay',prefix:'PF',modelId:'safety-phase-failure',terminals,pins:terminals.map(t=>t.label),
   fields:Object.fromEntries(Object.entries(settings).map(([key,value])=>[key,{type:'choice',default:String(value),choices:{false:'No',true:'Yes'}}])),
   specifications:settings,evidence:['IEC 60255-1'],circles:[[-40,0,5],[0,0,5],[40,0,5]],
   labels:[['L1',-40,-48],['L2',0,-48],['L3',40,-48],['PE',58,15]],previewBounds:'-66 -60 138 86'
 };
 parts[key]=[name,'','M -46 -8 H 46 Q 48 -8 48 -6 V 18 Q 48 20 46 20 H -46 Q -48 20 -48 18 V -6 Q -48 -8 -46 -8 Z M -40 -40 V -5 M 0 -40 V -5 M 40 -40 V -5 M 60 0 H 48',[[-40,-40],[0,-40],[40,-40],[60,0]]];
}
// ElectroCAD functional DIN rail. Manufacturer rails are cataloged separately.
{
 const key='electrocad:panel.din-rail',name='DIN rail';
 const terminals=[
   {id:'in',label:'IN',kind:'control',direction:'input'},
   {id:'out',label:'OUT',kind:'control',direction:'output'},
   {id:'common',label:'COM',kind:'control',direction:'bidirectional'}
 ];
 sourceParts[key]={
   source:'AdigunElectroCAD',discipline:'Electrical',category:'Distribution & Panel Hardware',family:'DIN rails',
   model:name,short:'Rail fill',prefix:'DR',modelId:'panel-din-rail',terminals,pins:terminals.map(t=>t.label),
   fields:{occupiedMm:{type:'number',default:350,label:'Occupied length (mm)'},railLengthMm:{type:'number',default:500,label:'Rail length (mm)'}},
   specifications:{occupiedMm:350,railLengthMm:500},evidence:['IEC 60715'],
   labels:[['IN',-49,-9],['OUT',49,-9],['COM',0,54]],previewBounds:'-72 -25 144 87',
   documentation:'The source model calculates rail occupancy from the configured lengths. Its control ports do not conduct power.'
 };
 const slots=[-20,0,20].map(x=>`M ${x-3} -2 h 6 a 2 2 0 0 1 0 4 h -6 a 2 2 0 0 1 0 -4 Z`).join(' ');
 parts[key]=[name,'','M -34 -8 H 34 V 8 H -34 Z M -60 0 H -34 M 34 0 H 60 M 0 8 V 40 '+slots,[[-60,0],[60,0],[0,40]]];
}
// ElectroCAD grid distribution-board symbol and functional catalog.
{
 const key='electrocad:panel.distribution-board',name='Distribution board / consumer unit';
 const terminals=['L1','L2','L3','PE'].map(label=>({
   id:label.toLowerCase(),label,kind:label==='PE'?'protective-earth':'power',direction:'bidirectional'
 }));
 sourceParts[key]={
   source:'AdigunElectroCAD',discipline:'Electrical',category:'Distribution & Panel Hardware',family:'Distribution boards',
   model:name,short:'Dist. board',prefix:'DB',modelId:'panel-distribution-board',terminals,pins:terminals.map(t=>t.label),
   fields:{energizedWays:{type:'number',default:6},totalWays:{type:'number',default:12}},
   specifications:{energizedWays:6,totalWays:12},evidence:['IEC 61439-3'],
   labels:[['L1',-40,-48],['L2',0,-48],['L3',40,-48],['PE',58,15]],previewBounds:'-65 -60 136 84',
   documentation:'Board utilization uses the configured energized and total ways.'
 };
 parts[key]=[name,'','M -45 -15 H 45 Q 48 -15 48 -12 V 12 Q 48 15 45 15 H -45 Q -48 15 -48 12 V -12 Q -48 -15 -45 -15 Z M -40 -40 V -15 M 0 -40 V -15 M 40 -40 V -15 M 60 0 H 48 M -17 -9 H 17 M -17 0 H 17 M -17 9 H 17',[[-40,-40],[0,-40],[40,-40],[60,0]]];
}
// ElectroCAD grid panel control symbols.
for(const [id,name,short,prefix,settings,standard] of [
 ['door-interlock','Door interlock switch','Interlock','DS',{doorClosed:true,keyReleased:false},'IEC 60947-5-1'],
 ['stack-light','Indicator tower stack light','Stack light','HL',{red:false,yellow:true,green:false},'IEC 60204-1']
]){
 const key='electrocad:panel.'+id,interlock=id==='door-interlock';
 const terminals=[
   {id:'in',label:'IN',kind:'control',direction:'input'},
   {id:'out',label:'OUT',kind:'control',direction:'output'},
   {id:'common',label:'COM',kind:'control',direction:'bidirectional'}
 ];
 sourceParts[key]={
   source:'AdigunElectroCAD',discipline:'Electrical',category:'Distribution & Panel Hardware',family:'Panel controls',
   model:name,short,prefix,modelId:'panel-'+id,terminals,pins:terminals.map(t=>t.label),specifications:settings,
   fields:Object.fromEntries(Object.entries(settings).map(([key,value])=>[key,{type:'choice',default:String(value),choices:{false:'No',true:'Yes'}}])),
   evidence:[standard],labels:[['IN',-46,-7],['OUT',46,-7],['COM',0,54]],previewBounds:'-74 -33 148 95',
   circles:interlock?[[0,9,2]]:[]
 };
 const width=interlock?22:12,edge=width-3;
 const housing=`M ${-edge} -24 H ${edge} Q ${width} -24 ${width} -21 V 21 Q ${width} 24 ${edge} 24 H ${-edge} Q ${-width} 24 ${-width} 21 V -21 Q ${-width} -24 ${-edge} -24 Z M -60 0 H ${-width} M ${width} 0 H 60 M 0 40 V 24`;
 parts[key]=[name,'',housing+(interlock?' M -11 0 H 11':' M -12 -8 H 12 M -12 8 H 12'),[[-60,0],[60,0],[0,40]]];
}
// ElectroCAD cable tray route and functional catalog.
{
 const key='electrocad:cable.tray',name='Cable tray / trunking';
 const terminals=[
   {id:'in',label:'IN',kind:'control',direction:'input'},
   {id:'out',label:'OUT',kind:'control',direction:'output'},
   {id:'common',label:'COM',kind:'control',direction:'bidirectional'}
 ];
 sourceParts[key]={
   source:'AdigunElectroCAD',discipline:'Electrical',category:'Wiring & Cables',family:'Cable routes',
   model:name,short:'Tray',prefix:'CT',modelId:'cable-tray',terminals,pins:terminals.map(t=>t.label),
   fields:{usedAreaMm2:{type:'number',default:40,label:'Used area (mm²)'},
     availableAreaMm2:{type:'number',default:100,label:'Available area (mm²)'}},
   evidence:['IEC 61537'],labels:[['IN',-50,-11],['OUT',50,-11],['COM',0,54]],
   previewBounds:'-74 -32 148 94',documentation:'Tray fill uses the configured used and available cross-sectional areas.'
 };
 parts[key]=[name,'','M -60 0 H 60 M -36 -14 H 36 M -36 14 H 36 M -24 -14 V 14 M -8 -14 V 14 M 8 -14 V 14 M 24 -14 V 14 M -47 12 H -36 M 0 14 V 40',[[-60,0],[60,0],[0,40]]];
}
// ElectroCAD physicalComponentCatalog.ts mechanical tray.
{
 const key='electrocad:panel.cable-tray-mechanical',name='Cable tray / trunking';
 const dimensions={lengthMm:1000,widthMm:100,depthMm:50};
 sourceParts[key]={
   source:'AdigunElectroCAD',revision:'37add1103ff1146a39bd0e8f99eb82c0db34da5c',
   discipline:'Electrical',category:'Wiring & Cables',family:'Cable routing hardware',
   model:name,short:'Mech. tray',prefix:'CT',terminals:[],pins:[],
   fields:Object.fromEntries(Object.entries(dimensions).map(([key,value])=>[key,{type:'number',default:value}])),
   specifications:dimensions,evidence:['IEC 61537'],previewBounds:'-70 -28 140 56',
   documentation:'Mechanical cable-routing hardware. Enter dimensions for the selected installation product.'
 };
 parts[key]=[name,'','M -60 0 H 60 M -36 -14 H 36 M -36 14 H 36 M -24 -14 V 14 M -8 -14 V 14 M 8 -14 V 14 M 24 -14 V 14 M -47 12 H -36',[]];
}
// ElectroCAD cable model grid symbols.
for(const [id,name,short,art,standard] of [
 ['multicore','Multi-core cable','Multi-core','M -28 -8 H 28 M -28 0 H 28 M -28 8 H 28','IEC 60228'],
 ['armored','Armored cable','Armored','M -28 -11 H 28 M -28 11 H 28 M -24 -5 L -16 5 -8 -5 0 5 8 -5 16 5 24 -5','IEC 60502-1'],
 ['shielded','Shielded cable','Shielded','M -28 -12 H 28 M -28 12 H 28 M -28 0 H 18 M 18 -6 L 27 0 18 6','IEC 61000-5-2']
]){
 const shielded=id==='shielded',key='electrocad:cable.'+id;
 const points=shielded?[[-60,-20],[60,0],[-60,20]]:[[-40,-40],[0,-40],[40,-40],[60,0]];
 const terminals=shielded?[
   {id:'supply',label:'+24 V',kind:'control',direction:'input'},
   {id:'signal',label:'SIG',kind:'control',direction:'output'},
   {id:'common',label:'0 V',kind:'control',direction:'bidirectional'}
 ]:['L1','L2','L3','PE'].map(label=>({id:label.toLowerCase(),label,kind:label==='PE'?'protective-earth':'power',direction:'bidirectional'}));
 const settings=shielded?{shieldBonded:true}:{currentA:10,lengthM:100,resistanceOhmPerKm:1.5};
 sourceParts[key]={
   source:'AdigunElectroCAD',discipline:'Electrical',category:'Wiring & Cables',family:'Cable models',
   model:name,short,prefix:'W',modelId:'cable-'+id,terminals,pins:terminals.map(t=>t.label),
   specifications:settings,evidence:[standard],fields:shielded?{
     shieldBonded:{type:'choice',default:'true',choices:{false:'Unbonded',true:'Bonded'}}
   }:Object.fromEntries(Object.entries(settings).map(([key,value])=>[key,{type:'number',default:value}])),
   labels:shielded?[['+24 V',-46,-30],['SIG',47,-8],['0 V',-46,32]]:[['L1',-40,-48],['L2',0,-48],['L3',40,-48],['PE',58,14]],
   previewBounds:'-74 -60 148 98',documentation:'The readout uses the configured cable conditions.'
 };
 const width=shielded?36:48,edge=width-3;
 const housing=`M ${-edge} -26 H ${edge} Q ${width} -26 ${width} -23 V 23 Q ${width} 26 ${edge} 26 H ${-edge} Q ${-width} 26 ${-width} 23 V -23 Q ${-width} -26 ${-edge} -26 Z`;
 const leads=shielded?'M -60 -20 H -36 M 60 0 H 36 M -60 20 H -36':'M -40 -40 V -26 M 0 -40 V -26 M 40 -40 V -26 M 60 0 H 48';
 parts[key]=[name,'',housing+' '+leads+' '+art,points];
}
// ElectroCAD grid pneumatic control symbols.
for(const [id,name,short,settings,art] of [
 ['valve-5-2','5/2 double-solenoid valve (bistable)','5/2',{extendCoil:false,retractCoil:false,initialPosition:'retract'},
   'M -26 -15 H 26 V 15 H -26 Z M 0 -15 V 15 M -22 8 L -4 -8 M 4 -8 L 22 8'],
 ['valve-3-2','3/2 solenoid valve (spring return)','3/2',{energized:false},
   'M -18 -15 H 18 V 15 H -18 Z M -13 8 L 13 -8 M 0 -15 V 15'],
 ['cylinder-single','Single-acting pneumatic cylinder','Single cyl.',{positionPercent:50,direction:'retract',elapsedSeconds:0,travelSeconds:4},
   'M -24 -12 H 10 V 12 H -24 Z M 10 0 H 28 M -18 -8 L -10 8 -2 -8 6 8'],
 ['cylinder-double','Double-acting pneumatic cylinder','Double cyl.',{positionPercent:50,direction:'hold',elapsedSeconds:0,travelSeconds:4},
   'M -24 -12 H 10 V 12 H -24 Z M -24 0 H 28']
]){
 const valve=id.startsWith('valve'),dual=id.endsWith('5-2')||id.endsWith('double');
 const inputs=dual?[['in-a','EXT',-20],['in-b','RET',valve?20:0]]:[['in','EN',valve?0:-20]];
 if(!valve)inputs.push(['motion','CMD',20]);
 const terminals=[
   ...inputs.map(([id,label])=>({id,label,kind:'control',direction:'input'})),
   {id:'out',label:valve?'CMD':'POS %',kind:'control',direction:'output'},
   {id:'common',label:'COM',kind:'control',direction:'bidirectional'}
 ];
 const key='electrocad:pneumatic.'+id;
 sourceParts[key]={
   source:'AdigunElectroCAD',discipline:'Pneumatics',category:'Pneumatics & Hydraulics',family:valve?'Directional valves':'Cylinders',
   model:name,short,prefix:valve?'YV':'CY',modelId:'pneumatic-'+id,terminals,pins:terminals.map(t=>t.label),
   specifications:settings,evidence:[valve?'ISO 1219-1':'ISO 4414'],
   fields:Object.fromEntries(Object.entries(settings).map(([key,value])=>[key,
     typeof value==='number'?{type:'number',default:value}:{
       type:'choice',default:String(value),choices:typeof value==='boolean'?{false:'Off',true:'On'}:
         {extend:'Extend',retract:'Retract',...(valve?{}:{hold:'Hold'})}
     }])),
   circles:valve?[[-32,0,4],[32,0,4]]:[],
   labels:[...inputs.map(([,label,y])=>[label,-50,y-6]),[terminals.at(-2).label,49,-8],['COM',0,54]],
   previewBounds:'-74 -36 148 98'
 };
 const housing='M -36 -26 H 36 Q 39 -26 39 -23 V 23 Q 39 26 36 26 H -36 Q -39 26 -39 23 V -23 Q -39 -26 -36 -26 Z';
 const leads=inputs.map(([, ,y])=>'M -60 '+y+' H -39').join(' ');
 parts[key]=[name,'',housing+' '+art+' '+leads+' M 60 0 H 39 M 0 40 V 26',[...inputs.map(([, ,y])=>[-60,y]),[60,0],[0,40]]];
}
// ElectroCAD grid compressor and pneumatic-control symbols.
for(const [id,name,short,prefix,settings,standard] of [
 ['compressor','Air compressor','Compressor','CP',{ratedLpm:120,running:false,loadFactor:1},'ISO 1217'],
 ['frl','Filter regulator lubricator','FRL','FRL',{supplyBar:8,regulatorBar:6,dropBar:0.4},'ISO 4414']
]){
 const compressor=id==='compressor',key='electrocad:pneumatic.'+id;
 const terminals=compressor?['L1','L2','L3','PE'].map(label=>({
   id:label.toLowerCase(),label,kind:label==='PE'?'protective-earth':'power',direction:'bidirectional'
 })): [
   {id:'in',label:'IN',kind:'control',direction:'input'},
   {id:'out',label:'OUT',kind:'control',direction:'output'},
   {id:'common',label:'COM',kind:'control',direction:'bidirectional'}
 ];
 sourceParts[key]={
   source:'AdigunElectroCAD',discipline:'Pneumatics',category:'Pneumatics & Hydraulics',family:'Air supply & preparation',
   model:name,short,prefix,modelId:'pneumatic-'+id,terminals,pins:terminals.map(t=>t.label),
   fields:Object.fromEntries(Object.entries(settings).map(([key,value])=>[key,typeof value==='boolean'
     ?{type:'choice',default:String(value),choices:{false:'Stopped',true:'Running'}}
     :{type:'number',default:value}])),
   specifications:settings,evidence:[standard],circles:compressor?[[0,0,15]]:[],
   labels:compressor?[['L1',-40,-48],['L2',0,-48],['L3',40,-48],['PE',58,14]]:[['IN',-46,-8],['OUT',46,-8],['COM',0,54]],
   previewBounds:compressor?'-67 -59 142 91':'-74 -37 148 100',
   documentation:'Simulation uses the configured operating inputs.'
 };
 const path=compressor
   ?'M -45 -24 H 45 Q 48 -24 48 -21 V 21 Q 48 24 45 24 H -45 Q -48 24 -48 21 V -21 Q -48 -24 -45 -24 Z M -40 -40 V -24 M 0 -40 V -24 M 40 -40 V -24 M 60 0 H 48 M -8 9 L 9 0 -8 -9 Z'
   :'M -36 -26 H 36 Q 39 -26 39 -23 V 23 Q 39 26 36 26 H -36 Q -39 26 -39 23 V -23 Q -39 -26 -36 -26 Z M -60 0 H -39 M 60 0 H 39 M 0 40 V 26 M -25 -12 H -11 V 12 H -25 Z M -7 -12 H 7 V 12 H -7 Z M 11 -12 H 25 V 12 H 11 Z M -18 -8 V 8 M 0 -8 V 8';
 parts[key]=[name,'',path,compressor?[[-40,-40],[0,-40],[40,-40],[60,0]]:[[-60,0],[60,0],[0,40]]];
}
// ElectroCAD grid logic blocks and functional catalog.
for(const [type,mark,inverted] of [['and','&',false],['or','≥1',false],['not','1',true],['nand','&',true],['nor','≥1',true],['xor','=1',false]]){
 const key='electrocad:logic.gate-'+type,short=type.toUpperCase(),name=short+' logic gate';
 const terminals=[
   {id:'in-a',label:'IN A',kind:'control',direction:'input'},
   {id:'in-b',label:'IN B',kind:'control',direction:'input'},
   {id:'out',label:'OUT',kind:'control',direction:'output'},
   {id:'common',label:'COM',kind:'control',direction:'bidirectional'}
 ];
 const field={type:'choice',default:'false',choices:{false:'Off',true:'On'}};
 sourceParts[key]={
   source:'AdigunElectroCAD',discipline:'PLC',category:'Logic & Control',family:'Logic gates',
   model:name,short,prefix:'LG',modelId:'logic-gate-'+type,terminals,pins:terminals.map(t=>t.label),
   fields:type==='not'?{inputA:field}:{inputA:field,inputB:field},evidence:['IEC 61131-3'],
   circles:inverted?[[28,0,4]]:[],labels:[[mark,0,4],['IN A',-44,-26],['IN B',-44,14],['OUT',46,-7],['COM',0,54]],
   previewBounds:'-74 -39 148 101',documentation:type==='not'?'The NOT gate evaluates IN A.':'Unwired inputs use their configured Boolean values.'
 };
 parts[key]=[name,'','M -24 -27 H 24 V 27 H -24 Z M -60 -20 H -24 M -60 20 H -24 M '+(inverted?32:24)+' 0 H 60 M 0 27 V 40',[[-60,-20],[-60,20],[60,0],[0,40]]];
}
// ElectroCAD grid logic controls and functional catalog.
for(const [id,name,short,prefix,modelId,mark,previous] of [
 ['output-coil','Output coil','Coil','Q','logic-output-coil'],
 ['no-contact','Normally Open contact','NO','K','logic-no'],
 ['nc-contact','Normally Closed contact','NC','K','logic-nc'],
 ['set-coil','Set latch coil','Set','S','logic-set-coil','S',false],
 ['reset-coil','Reset latch coil','Reset','R','logic-reset-coil','R',true],
 ['edge-positive','Positive edge trigger','Rising','P','logic-edge-positive','P',false],
 ['edge-negative','Negative edge trigger','Falling','N','logic-edge-negative','N',true]
]){
 const key='electrocad:logic.'+id;
 const coil=id.endsWith('coil'),edge=id.startsWith('edge-');
 const choice=value=>({type:'choice',default:String(value),choices:{false:'Off',true:'On'}});
 const terminals=[
   {id:'in',label:'IN',kind:'control',direction:'input'},
   {id:'out',label:'OUT',kind:'control',direction:'output'},
   {id:'common',label:'COM',kind:'control',direction:'bidirectional'}
 ];
 sourceParts[key]={
   source:'AdigunElectroCAD',discipline:'PLC',category:'Logic & Control',family:coil?'Coils':edge?'Edge triggers':'Contacts',
   model:name,short,prefix,modelId,
   terminals,pins:terminals.map(t=>t.label),evidence:['IEC 61131-3'],
   fields:{input:choice(false),...(mark?{previous:choice(previous)}:{})},
   labels:[...(mark?[[mark,0,4]]:[]),['IN',-46,-7],['OUT',46,-7],['COM',0,54]],previewBounds:'-74 -26 148 86',
   documentation:'Use a compatible wired Boolean output or the configured input.',
   ...(!coil&&!edge?{contactPaths:{released:'M -16 0 L 16 -13',energized:'M -16 0 H 16'}}:{})
 };
 const leads='M -60 0 H -16 M 16 0 H 60 M 0 40 V 18';
 const symbol=coil?' M -23 -12 Q -9 0 -23 12 M 23 -12 Q 9 0 23 12 M -5 18 H 5':
   edge?' M -16 -18 H 16 V 18 H -16 Z':' M -5 18 H 5';
 parts[key]=[name,'',leads+symbol,[[-60,0],[60,0],[0,40]]];
}
// ElectroCAD grid logic symbols and functional catalog.
for(const [kind,caption,mark,math] of [
 ['greater-than','Greater-than','>'],['less-than','Less-than','<'],['equal-to','Equal-to','='],
 ['add','Add','+',true],['subtract','Subtract','−',true],['multiply','Multiply','×',true],['divide','Divide','÷',true]
]){
 const modelId=(math?'logic-math-':'logic-comparator-')+kind;
 const key='electrocad:'+modelId.replace('logic-','logic.'),name=caption+(math?' math block':' comparator');
 const terminals=[
   {id:'in-a',label:'IN A',kind:'control',direction:'input'},
   {id:'in-b',label:'IN B',kind:'control',direction:'input'},
   {id:'out',label:'OUT',kind:'control',direction:'output'},
   {id:'common',label:'COM',kind:'control',direction:'bidirectional'}
 ];
 sourceParts[key]={
   source:'AdigunElectroCAD',discipline:'PLC',category:'Logic & Control',family:math?'Math blocks':'Comparators',model:name,
   short:mark,prefix:math?'MTH':'CMP',modelId,terminals,pins:terminals.map(t=>t.label),
   fields:{left:{type:'number',default:1},right:{type:'number',default:math?1:0}},evidence:['IEC 61131-3'],
   labels:[[mark,0,6],['IN A',-44,-26],['IN B',-44,14],['OUT',46,-7],['COM',0,54]],previewBounds:'-74 -39 148 101',
   documentation:'Either input accepts a wired numeric signal. Unwired inputs use configured values.'
 };
 const path=math
   ?'M -21 -27 H 21 Q 24 -27 24 -24 V 24 Q 24 27 21 27 H -21 Q -24 27 -24 24 V -24 Q -24 -27 -21 -27 Z M -60 -20 H -24 M -60 20 H -24 M 24 0 H 60 M 0 27 V 40'
   :'M -19 -15 H 19 Q 22 -15 22 -12 V 12 Q 22 15 19 15 H -19 Q -22 15 -22 12 V -12 Q -22 -15 -19 -15 Z M -60 -20 H -22 V -15 M -60 20 H -22 V 15 M 22 0 H 60 M 0 15 V 40';
 parts[key]=[name,'',path,[[-60,-20],[-60,20],[60,0],[0,40]]];
}
// ElectroCAD grid HVAC control symbols and functional catalog.
for(const [id,name,short,prefix,mark,settings,standard] of [
 ['thermostat','Thermostat','Thermostat','TH','T',{temperatureC:20,setpointC:21,hysteresisC:2,previous:false,enabled:true},'IEC 60730-2-9'],
 ['humidistat','Humidistat','Humidistat','HU','H',{humidityPercent:65,setpointPercent:60,hysteresisPercent:4,previous:false,enabled:true},'IEC 60730-2-13'],
 ['damper','Damper actuator','Damper','DA','',{positionPercent:30,commandPercent:80,elapsedSeconds:1,travelSeconds:10,requireWiredCommand:false},'IEC 60730-2-14']
]){
 const key='electrocad:hvac.'+id;
 const terminals=[
   {id:'in',label:'IN',kind:'control',direction:'input'},
   {id:'out',label:'OUT',kind:'control',direction:'output'},
   {id:'common',label:'COM',kind:'control',direction:'bidirectional'}
 ];
 const labels=[['IN',-46,-7],['OUT',46,-7],['COM',0,54]];
 sourceParts[key]={
   source:'AdigunElectroCAD',discipline:'Engineering',category:'HVAC',family:'Climate controls',
   model:name,short,prefix,modelId:'hvac-'+id,terminals,pins:terminals.map(({label})=>label),
   fields:Object.fromEntries(Object.entries(settings).map(([key,value])=>[key,typeof value==='boolean'
     ?{type:'choice',default:String(value),choices:{false:'No',true:'Yes'}}
     :{type:'number',default:value}])),
   specifications:settings,evidence:[standard],previewBounds:'-74 -28 148 90',
   labels:mark?[[mark,0,5],...labels]:labels,
   ...(mark?{circles:[[0,0,14]],contactPaths:{released:'M -12 22 L 5 16 M 9 22 H 12',energized:'M -12 22 H 12'}}:{damperBlades:true})
 };
 parts[key]=[name,'','M -22 -19 H 22 Q 24 -19 24 -17 V 30 Q 24 32 22 32 H -22 Q -24 32 -24 30 V -17 Q -24 -19 -22 -19 Z M -60 0 H -24 M 60 0 H 24 M 0 40 V 32',[[-60,0],[60,0],[0,40]]];
}
// ElectroCAD grid climate-power symbols and functional catalog.
{
 const points=[[-40,-40],[0,-40],[40,-40],[60,0]];
 const terminals=['L1','L2','L3','PE'].map(label=>({
   id:label.toLowerCase(),label,kind:label==='PE'?'protective-earth':'power',direction:'bidirectional'
 }));
 const housing='M -46 -34 H 46 Q 48 -34 48 -32 V 4 Q 48 6 46 6 H -46 Q -48 6 -48 4 V -32 Q -48 -34 -46 -34 Z M -40 -40 V -34 M 0 -40 V -34 M 40 -40 V -34 M 60 0 H 48';
 const fanBlades=[0,120,240].map(degrees=>{
   const angle=degrees*Math.PI/180;
   const rotate=([x,y])=>[(x*Math.cos(angle)-y*Math.sin(angle)).toFixed(2),(x*Math.sin(angle)+y*Math.cos(angle)-14).toFixed(2)].join(' ');
   return 'M 0 -14 C '+[[14,-3],[15,-12],[4,-13]].map(rotate).join(' ');
 }).join(' ');
 for(const [id,name,short,prefix,settings,path,standard] of [
   ['heater','Heating element','Heater','EH',{setpointC:25,temperatureC:20,ratedPowerW:1500},
     'M -19 -14 H -14 L -7 -24 L 0 -4 L 7 -24 L 14 -14 H 19','IEC 60335-2-30'],
   ['cooling-fan','Cooling fan','Fan','FN',{airflowM3PerHour:300,temperatureRiseC:10},
     fanBlades,'IEC 60335-2-80'],
   ['chiller','Chiller / compressor unit','Chiller','CH',{ratedCoolingW:1500,compressorRunning:true},
     'M -13 -14 H 13 M -6.5 -25.26 L 6.5 -2.74 M -6.5 -2.74 L 6.5 -25.26','IEC 60335-2-40']
 ]){
   const key='electrocad:hvac.'+id;
   sourceParts[key]={
     source:'AdigunElectroCAD',discipline:'Engineering',category:'HVAC',family:'Climate equipment',
     model:name,short,prefix,modelId:'hvac-'+id,terminals,pins:terminals.map(({label})=>label),
     specifications:settings,evidence:[standard],
     fields:Object.fromEntries(Object.entries(settings).map(([key,value])=>[key,typeof value==='boolean'
       ?{type:'choice',default:String(value),choices:{false:'Stopped',true:'Running'}}
       :{type:'number',default:value}])),
     circles:id==='heater'?[]:[[0,-14,15]],labels:[['L1',-40,-48],['L2',0,-48],['L3',40,-48],['PE',58,14]],
     previewBounds:'-65 -60 136 82',documentation:'The readout uses the configured operating inputs.'
   };
   parts[key]=[name,'',housing+' '+path,points];
 }
}
// Panel thermal equipment uses the same source grid symbols as HVAC equipment.
for(const [id,name,prefix] of [
 ['heater','Panel heater','PH'],
 ['cooling-fan','Panel cooling fan','PFN']
]){
 const baseKey='electrocad:hvac.'+id, key='electrocad:panel.'+id;
 const base=sourceParts[baseKey];
 const specifications={...base.specifications};
 const fields={...base.fields};
 if(id==='heater'){
   specifications.ratedPowerW=150;
   fields.ratedPowerW={...fields.ratedPowerW,default:150};
 }
 sourceParts[key]={
   ...base,discipline:'Electrical',category:'Distribution & Panel Hardware',family:'Panel thermal equipment',
   model:name,prefix,modelId:'panel-'+id,specifications,fields,evidence:['IEC 60204-1']
 };
 parts[key]=[name,...parts[baseKey].slice(1)];
}
// ElectroCAD grid signal converter symbols and functional catalog.
for(const [id,name,mark,settings,inputLabel] of [
 ['adc','Analog to digital converter','A/D',{milliamp:12,requireWiredInput:false,faultOnOutOfRange:false}],
 ['dac','Digital to analog converter','D/A',{raw:13824}],
 ['resistance-transmitter','Resistance to 4–20 mA transmitter','Ω → mA',{resistanceOhm:120,lowerOhm:100,upperOhm:140,requireWiredInput:false},'Ω IN'],
 ['current-transmitter','Current to 4–20 mA transmitter','A → mA',{inputAmps:2.5,lowerAmps:0,upperAmps:5,requireWiredInput:false},'A IN']
]){
 const key='electrocad:signal.'+id;
 const halfWidth=inputLabel?33:24;
 const prefix=inputLabel?'TX':id.toUpperCase();
 const terminals=[
   {id:'in',label:inputLabel??'IN',kind:'control',direction:'input'},
   {id:'out',label:inputLabel?'mA OUT':'OUT',kind:'control',direction:'output'},
   {id:'common',label:'COM',kind:'control',direction:'bidirectional'}
 ];
 sourceParts[key]={
   source:'AdigunElectroCAD',discipline:'Electrical',category:'Advanced Sensors & Instrumentation',
   family:'Signal converters',model:name,short:inputLabel?mark:prefix,prefix,modelId:'signal-'+id,
   terminals,pins:terminals.map(t=>t.label),specifications:settings,evidence:[inputLabel?'IEC 60381-1':'IEC 61131-2'],
   fields:Object.fromEntries(Object.entries(settings).map(([key,value])=>[key,typeof value==='boolean'
     ?{type:'choice',default:String(value),choices:{false:'No',true:'Yes'}}
     :{type:'number',default:value}])),
   labels:[[mark,0,5],[terminals[0].label,-46,-7],[terminals[1].label,46,-7],['COM',0,54]],previewBounds:'-74 -26 148 86',
   documentation:inputLabel?'The calibrated output carries a 4–20 mA signal.':id==='adc'
     ?'Wired input accepts a level sensor, transmitter or DAC current output.':'Output current uses the configured PLC raw value.'
 };
 const corner=halfWidth-3;
 const path=`M ${-corner} -16 H ${corner} Q ${halfWidth} -16 ${halfWidth} -13 V 13 Q ${halfWidth} 16 ${corner} 16 H ${-corner} Q ${-halfWidth} 16 ${-halfWidth} 13 V -13 Q ${-halfWidth} -16 ${-corner} -16 Z M -60 0 H ${-halfWidth} M ${halfWidth} 0 H 60 M 0 16 V 40`;
 parts[key]=[name,'',path,[[-60,0],[60,0],[0,40]]];
}
// ElectroCAD grid-powered sensor symbols and functional catalog.
{
 const points=[[-60,-20],[60,0],[-60,20]];
 const terminals=[
   {id:'supply',label:'+24 V',kind:'control',direction:'input'},
   {id:'signal',label:'SIG',kind:'control',direction:'output'},
   {id:'common',label:'0 V',kind:'control',direction:'bidirectional'}
 ];
 const housing='M -27 -26 H 27 Q 30 -26 30 -23 V 23 Q 30 26 27 26 H -27 Q -30 26 -30 23 V -23 Q -30 -26 -27 -26 Z M -60 -20 H -30 M 60 0 H 30 M -60 20 H -30';
 const sensors=[
   ['encoder','sensor-encoder','Rotary encoder','Pulse encoder',{revolutions:1,pulsesPerRevolution:1024},
     'M 0 -14 V -8 M 14 0 H 8 M 0 14 V 8 M -14 0 H -8',[[0,0,14],[0,0,3]],'IEC 61131-2'],
   ['flow-pulse','sensor-flow','Flow sensor (pulse output)','Flow',{flowLpm:10,pulsesPerLitre:100},
     'M -18 0 H 18 m -7 -6 l 7 6 -7 6',[[0,0,13]],'IEC 61131-2'],
   ['level-4-20','sensor-level-4-20','Level sensor (4–20 mA)','Level',{levelPercent:50,simulateOpenLoop:false},
     'M -15 -13 V 13 H 15 V -13 M -14 5 H 14',[],'IEC 61131-2'],
   ['vibration','sensor-vibration','Vibration sensor','Vibration',{acceleration:2},
     'M -21 0 h 6 l 7 -10 8 20 8 -20 8 20 5 -10',[],'IEC 60068-2-6']
 ];
 for(const [id,modelId,name,short,specifications,path,circles,standard] of sensors){
   const key='electrocad:sensor.'+id;
   sourceParts[key]={
     source:'AdigunElectroCAD',discipline:'Electrical',category:'Advanced Sensors & Instrumentation',family:'Powered sensors',
     model:name,short,prefix:'B',modelId,terminals,pins:terminals.map(({label})=>label),specifications,circles,
     fields:Object.fromEntries(Object.entries(specifications).map(([key,value])=>[key,typeof value==='boolean'
       ?{type:'choice',default:String(value),choices:{false:'Closed',true:'Open'}}
       :{type:'number',default:value}])),
     labels:[['+24 V',-46,-30],['SIG',47,-8],['0 V',-46,32]],previewBounds:'-75 -42 150 84',
     documentation:'The signal readout is calculated from the configured sensor input.'
   };
   parts[key]=[name,'',housing+' '+path,points];
 }
}
// ElectroCAD functionalCatalog.ts and FunctionalSymbol, revision 37add1103ff1146a39bd0e8f99eb82c0db34da5c.
{
 const dcPins=[['dc-positive','+'],['dc-negative','−'],['pe','PE']];
 const dcPoints=[[-60,0],[60,0],[0,40]];
 const records=[
   ['solar-panel-dc','Solar panel','PV','renewable-solar-panel',dcPins,dcPoints,
     'M -60 0 H -20 M 60 0 H 20 M 0 40 V 15 M -18 -15 H 18 Q 20 -15 20 -13 V 13 Q 20 15 18 15 H -18 Q -20 15 -20 13 V -13 Q -20 -15 -18 -15 Z M -7 -15 V 15 M 7 -15 V 15 M -20 -7 H 20 M -20 7 H 20',
     {irradianceWPerM2:800,areaM2:2,efficiency:0.2},'IEC 61215'],
   ['battery-bank-dc','Battery bank','BAT','renewable-battery-bank',dcPins,dcPoints,
     'M -60 0 H -5 M 60 0 H 5 M 0 40 V 15 M -5 -12 V 12 M 5 -7 V 7',
     {previousPercent:60,currentA:10,capacityAh:100,elapsedHours:1},'IEC 61427-1'],
   ['inverter-single-phase','DC to AC inverter · single phase','INV','renewable-inverter',
     [['dc-positive','DC+'],['dc-negative','DC−'],['ac-line','AC L'],['ac-neutral','AC N'],['pe','PE']],
     [[-60,-20],[-60,20],[60,-20],[60,20],[0,40]],
     'M -22 -26 H 22 Q 24 -26 24 -24 V 24 Q 24 26 22 26 H -22 Q -24 26 -24 24 V -24 Q -24 -26 -22 -26 Z M -60 -20 H -24 M -60 20 H -24 M 60 -20 H 24 M 60 20 H 24 M 0 40 V 26 M 0 -20 V 26',
     {dcPowerW:800,efficiency:0.93,ratedPowerW:1000},'IEC 62109-1']
 ];
 for(const [id,name,prefix,modelId,pins,points,path,specifications,standard] of records){
   const key='electrocad:renewable.'+id,inverter=prefix==='INV';
   sourceParts[key]={
     source:'AdigunElectroCAD',discipline:'Electrical',category:'Solar & Renewable Energy',family:'Renewable power',
     short:inverter?'Inverter':name,model:name,prefix,modelId,pins:pins.map(([,label])=>label),
     terminals:pins.map(([id,label],index)=>({id,label,kind:id==='pe'?'protective-earth':'power',
       direction:id==='pe'||!inverter?'bidirectional':index<2?'input':'output'})),
     fields:Object.fromEntries(Object.entries(specifications).map(([key,value])=>[key,{type:'number',default:value}])),
     specifications,evidence:[standard],dashedPath:prefix==='BAT'?'M -20 15 H 20':undefined,
     labels:[...(inverter?[['DC',-12,4],['~',12,4]]:[]),...points.map(([x,y],i)=>[pins[i][1],x,y+(y===40?12:-6)])],
     previewBounds:'-72 -43 144 100',
     documentation:'Wiring uses the original ports. The numerical readout uses the configured inputs.'
   };
   parts[key]=[name,'',path,points];
 }
}
// ElectroCAD functionalCatalog power-terminal variants and FunctionalSymbol artwork.
for(const [id,name,short,prefix,category,modelId,settings,standard,path,legend] of [
 ['renewable.solar-panel','Solar panel','Solar calc.','PV','Solar & Renewable Energy','renewable-solar-panel',
   {irradianceWPerM2:800,areaM2:2,efficiency:0.2},'IEC 61215',
   'M -18 -15 H 18 Q 20 -15 20 -13 V 13 Q 20 15 18 15 H -18 Q -20 15 -20 13 V -13 Q -20 -15 -18 -15 Z M -7 -15 V 15 M 7 -15 V 15 M -20 -7 H 20 M -20 7 H 20'],
 ['renewable.battery-bank','Battery bank','Battery calc.','BAT','Solar & Renewable Energy','renewable-battery-bank',
   {previousPercent:60,currentA:10,capacityAh:100,elapsedHours:1},'IEC 61427-1','M -24 0 H -5 M 5 0 H 24 M -5 -12 V 12 M 5 -7 V 7'],
 ['renewable.inverter','DC to AC inverter','Inverter calc.','INV','Solar & Renewable Energy','renewable-inverter',
   {dcPowerW:800,efficiency:0.93,ratedPowerW:1000},'IEC 62109-1',
   'M -20 -14 H 20 Q 23 -14 23 -11 V 11 Q 23 14 20 14 H -20 Q -23 14 -23 11 V -11 Q -23 -14 -20 -14 Z','DC~'],
 ['renewable.grid-tie','Grid tie switch','Grid tie calc.','GT','Solar & Renewable Energy','renewable-grid-tie',
   {gridPresent:true,frequencyDifferenceHz:0.05},'IEC 61727','M -25 0 H -7 M 7 0 H 25 M -7 10 L 7 -10 M 20 -14 V 14'],
 ['panel.busbar','Three-phase and neutral busbar','Busbar calc.','BB','Distribution & Panel Hardware','panel-busbar',
   {currentA:50,ratedCurrentA:100},'IEC 61439-1','M -27 -8 H 27 M -27 0 H 27 M -27 8 H 27 M -20 16 H 20']
]){
 const key='electrocad:'+id,busbar=id==='panel.busbar';
 const terminals=['L1','L2','L3','PE'].map((label,index)=>({
   id:label.toLowerCase(),label,kind:index===3?'protective-earth':'power',direction:'bidirectional'
 }));
 const points=[[-60,-40],[-60,-20],[-60,20],[60,40]];
 const leads='M -60 -40 H -36 M -60 -20 H -36 M -60 20 H -36 M 60 40 H 36';
 sourceParts[key]={
   source:'AdigunElectroCAD',revision:'37add1103ff1146a39bd0e8f99eb82c0db34da5c',
   discipline:'Electrical',category,family:busbar?'Busbars':'Renewable power',
   model:name,short,prefix,modelId,pins:terminals.map(terminal=>terminal.label),terminals,
   ...(id==='renewable.grid-tie'?{gridTie:true}:{}),
   fields:Object.fromEntries(Object.entries(settings).map(([field,value])=>[
     field,typeof value==='boolean'?{type:'choice',default:String(value),choices:{true:'Present',false:'Absent'}}:
       {type:'number',default:value}
   ])),
   specifications:settings,evidence:[standard],previewBounds:'-75 -58 150 112',
   documentation:'The readout uses configured engineering inputs. Use the ported model for physical device ports.',
   labels:[...(legend?[[legend,0,5]]:[]),...points.map(([x,y],index)=>[terminals[index].label,x-Math.sign(x)*10,y-7])]
 };
 parts[key]=[name,short,path+' '+leads,points];
}
// ElectroCAD functionalCatalog.ts and grid charge controller symbol.
{
 const key='electrocad:renewable.charge-controller';
 const specifications={solarInputW:480,batteryVoltageV:48,maximumCurrentA:8};
 const points=[[-60,0],[60,0],[0,40]];
 const terminals=[
   {id:'in',label:'IN',kind:'control',direction:'input'},
   {id:'out',label:'OUT',kind:'control',direction:'output'},
   {id:'common',label:'COM',kind:'control',direction:'bidirectional'}
 ];
 sourceParts[key]={
   source:'AdigunElectroCAD',discipline:'Electrical',category:'Solar & Renewable Energy',family:'Renewable power',
   short:'Charge Ctrl',model:'Charge controller',prefix:'CC',modelId:'renewable-charge-controller',
   terminals,pins:terminals.map(({label})=>label),specifications,evidence:['IEC 62509'],
   fields:Object.fromEntries(Object.entries(specifications).map(([name,value])=>[name,{type:'number',default:value}])),
   labels:[['CC',0,5],['IN',-46,-7],['OUT',46,-7],['COM',0,54]],previewBounds:'-74 -26 148 86',
   documentation:'Charge current uses the configured solar input, battery voltage and current limit.'
 };
 parts[key]=['Charge controller','','M -18 -14 H 18 Q 21 -14 21 -11 V 11 Q 21 14 18 14 H -18 Q -21 14 -21 11 V -11 Q -21 -14 -18 -14 Z M -60 0 H -21 M 60 0 H 21 M 0 40 V 14',points];
}
// ElectroCAD functionalCatalog.ts, revision 37add1103ff1146a39bd0e8f99eb82c0db34da5c.
{
 const key='electrocad:panel.busbar-3p-n',name='Three-phase and neutral busbar';
 const ys=[-40,-20,0,20],conductors=['L1','L2','L3','N'];
 const points=ys.flatMap(y=>[[-60,y],[60,y]]);
 const pins=conductors.flatMap(label=>[label+' left',label+' right']);
 const path=ys.map(y=>`M -60 ${y} H 60`).join(' ');
 sourceParts[key]={
   source:'AdigunElectroCAD',discipline:'Electrical',category:'Distribution & Panel Hardware',family:'Busbars',
   short:'3P+N busbar',model:name,prefix:'BB',modelId:'panel-busbar',pins,
   terminals:pins.map(label=>({id:label.toLowerCase().replace(' ','-'),label,kind:'power',direction:'bidirectional'})),
   wiring:[[0,1],[2,3],[4,5],[6,7]],
   fields:{currentA:{type:'number',default:50},ratedCurrentA:{type:'number',default:100}},
   specifications:{currentA:50,ratedCurrentA:100},evidence:['IEC 61439-1'],
   labels:points.map(([x,y],i)=>[conductors[Math.floor(i/2)],x-Math.sign(x)*10,y-6]),
   documentation:'The four rails conduct independently. Utilization uses the configured current and rating.'
 };
 parts[key]=[name,'',path,points];
}
{
 const key='electrocad:renewable.grid-tie-two-pole',name='Grid tie switch · two pole';
 const points=[[-60,-20],[-60,20],[60,-20],[60,20]];
 const pins=['Source L','Source N','Grid L','Grid N'];
 const ids=['source-line','source-neutral','grid-line','grid-neutral'];
 const path=points.map(([x,y])=>`M ${x} ${y} H ${Math.sign(x)*12}`).join(' ');
 const contact=closed=>[-20,20].map(y=>`M -12 ${y} L 12 ${y-(closed?0:8)}`).join(' ');
 sourceParts[key]={
   source:'AdigunElectroCAD',discipline:'Electrical',category:'Solar & Renewable Energy',family:'Grid tie switches',
   short:'Grid tie 2P',model:name,prefix:'GT',modelId:'ideal-terminal-block',pins,
   terminals:ids.map((id,i)=>({id,label:pins[i],kind:'power',direction:i<2?'input':'output'})),
   wiring:[[0,2],[1,3]],gridTie:true,knife:{open:contact(false),closed:contact(true)},
   dashedPath:'M -6 -10 V 6',fields:{
     gridPresent:{type:'choice',default:'true',choices:{true:'Present',false:'Absent'}},
     frequencyDifferenceHz:{type:'number',default:0.05}
   },
   specifications:{gridPresent:true,frequencyDifferenceHz:0.05},evidence:['IEC 61727'],
   labels:points.map(([x,y],i)=>[pins[i],x-Math.sign(x)*12,y-6]),
   documentation:'The two contacts close when the configured grid is present and the absolute frequency difference is at most 0.2 Hz.'
 };
 parts[key]=[name,'',path,points];
}
// ElectroCAD modeledCatalog.ts and FunctionalSymbol, revision 37add1103ff1146a39bd0e8f99eb82c0db34da5c.
{
 const key='electrocad:iec.safety-relay.01',name='Pilz PNOZ X2.7P · 24 V AC/DC (777305)';
 const pins=['A1','A2','S11','S52','S21','S22','S12','S34','13','14','23','24','33','34','41','42'];
 const points=[[-20,-100],[20,-100],...[-60,-40,-20,20,40,60].map(y=>[-80,y]),
   ...[-80,-60,-40,-20,20,40,60,80].map(y=>[80,y])];
 const released=[[14,15]],energized=[[8,9],[10,11],[12,13]];
 const contactPath=active=>[8,10,12,14].map(index=>{
   const y=points[index][1],end=points[index+1][1],closed=index===14?!active:active;
   return `M 54 ${y} H 33 M 54 ${end} H 33 M 33 ${y} L ${closed?33:27} ${end}`;
 }).join(' ');
 const path='M -50 -86 H 50 Q 54 -86 54 -82 V 82 Q 54 86 50 86 H -50 Q -54 86 -54 82 V -82 Q -54 -86 -50 -86 Z '+
   points.map(([x,y],i)=>`M ${x} ${y} ${i<2?'V -86':'H '+Math.sign(x)*54}`).join(' ');
 const booleanField=initial=>({type:'choice',default:String(initial),choices:{true:'Yes',false:'No'}});
 sourceParts[key]={
   source:'AdigunElectroCAD',discipline:'Electrical',category:'Safety & Signalling',family:'Safety relays',
   manufacturer:'Pilz',model:name,short:'PNOZ X2.7P',prefix:'KSR',modelId:'catalog-safety-relay',pins,
   terminals:pins.map((label,i)=>({id:label.toLowerCase(),label,kind:'control',direction:[0,1,7].includes(i)?'input':'bidirectional'})),
   switchedContacts:{released,energized},contactPaths:{released:contactPath(false),energized:contactPath(true)},
   fields:{nominalVoltageV:{type:'number',default:24},channelAClosed:booleanField(true),channelBClosed:booleanField(true),reset:booleanField(false)},
   specifications:{nominalVoltageV:24,orderCode:'777305',safetyContacts:'3 NO',auxiliaryContact:'1 NC'},
   labels:[['PILZ',0,-5],['PNOZ X2.7P',0,15],...points.map(([x,y],i)=>[pins[i],x,y-5])],
   previewBounds:'-96 -115 192 211',
   datasheet:'https://www.pilz.com/download/open/PNOZ_X2_7P_Operat_Manual_1004081-EN-24.pdf',
   documentation:'Educational reset model. During Run, operate the simulated channel states and Reset in Properties. The model covers contact continuity and monitored reset.'
 };
 parts[key]=[name,'24 V AC/DC',path,points];
}
// ElectroCAD modeledCatalog.ts, revision 37add1103ff1146a39bd0e8f99eb82c0db34da5c.
{
 const key='electrocad:iec.dc-control-supply.01';
 const name='Siemens SITOP PSU100C 6EP1332-5BA10';
 const points=[[-60,-20],[-60,0],[-60,20],[60,-20],[60,0],[60,20]];
 const pins=['L','N','PE','+24V','0V','0V'];
 const ids=['line-in','neutral-in','pe','plus-out','zero-out','zero-out-2'];
 const path='M -26 -27 H 26 Q 29 -27 29 -24 V 24 Q 29 27 26 27 H -26 Q -29 27 -29 24 V -24 Q -29 -27 -26 -27 Z M -16 3 H 16 M -8 -5 H 8 M 0 -11 V 1 '+points.map(([x,y])=>`M ${x} ${y} H ${Math.sign(x)*29}`).join(' ');
 sourceParts[key]={
   source:'AdigunElectroCAD',discipline:'Electrical',category:'Power Supply',family:'DC control supplies',
   manufacturer:'Siemens',model:name,short:'PSU100C',prefix:'G',modelId:'catalog-dc-control-supply',
   pins,terminals:ids.map((id,i)=>({id,label:pins[i],kind:i===2?'protective-earth':'control',direction:i<2?'input':i===2?'bidirectional':'output'})),
   wiring:[[4,5]],fields:{
     inputVoltageV:{type:'number',default:230},nominalVoltageV:{type:'number',default:24},ratedCurrentA:{type:'number',default:4},
     outputEnabled:{type:'choice',default:'true',choices:{true:'Enabled',false:'Disabled'}}
   },
   specifications:{inputVoltageV:230,nominalVoltageV:24,ratedCurrentA:4},
   datasheet:'https://mall.industry.siemens.com/mall/en/co/Catalog/Product/6EP1332-5BA10',
   labels:[['DC',0,20],...points.map(([x,y],i)=>[pins[i],x,y-5])],
   documentation:'An isolated nominal DC output is available when the configured AC input is present. Both 0 V terminals share the return. Regulation and overload protection are outside the model.'
 };
 parts[key]=[name,'24 V / 4 A',path,points];
}
// ElectroCAD userSymbolCatalog.ts, revision 37add1103ff1146a39bd0e8f99eb82c0db34da5c.
{
 const key='electrocad:user.indicator-lamp',pins=['T1','T2'];
 const path='M -60 0 H -12 M 12 0 H 60 M -6 -6 L 6 6 M -6 6 L 6 -6';
 sourceParts[key]={
   source:'AdigunElectroCAD',discipline:'Electrical',category:'User Symbols',family:'Pilot indicators',
   model:'Indicator lamp',short:'Pilot lamp',prefix:'H',modelId:'indicator-lamp-v1',pins,
   terminals:pins.map(label=>({id:label.toLowerCase(),label,kind:'control',direction:'bidirectional'})),
   fields:{
     ratedVoltageV:{type:'number',default:0},dc:{type:'choice',default:'true',choices:{true:'DC',false:'AC'}},
     color:{type:'string',default:'#64748b'},indication:{type:'string',default:'Unassigned'},
     terminalLabel1:{type:'string',default:'T1',maximumLength:8},terminalLabel2:{type:'string',default:'T2',maximumLength:8}
   },
   evidence:['IEC 60073', 'https://webstore.iec.ch/en/publication/587'],
   documentation:'The pilot illuminates across a complete control circuit of the configured voltage and supply type. T1 is positive for DC.'
 };
 parts[key]=['Indicator lamp','',path,[[-60,0],[60,0]]];
}
// ElectroCAD dolCatalog.ts and FunctionalSymbol, revision 37add1103ff1146a39bd0e8f99eb82c0db34da5c.
{
 const key='electrocad:overload.thermal';
 const name='Siemens SIRIUS 3RU2126-4AB0 · 11–16 A';
 const xs=[-40,0,40];
 const points=[...xs.map(x=>[x,-40]),...xs.map(x=>[x,40]),[-60,-20],[-60,20],[60,-20],[60,20]];
 const pins=['1/L1','3/L2','5/L3','2/T1','4/T2','6/T3','95','96','97','98'];
 const ids=['l1-in','l2-in','l3-in','t1','t2','t3','aux-95','aux-96','aux-97','aux-98'];
 const path='M -49 -13 H 49 V 13 H -49 Z '+xs.map(x=>`M ${x} -40 V -12 l -5 5 10 5 -10 5 10 5 -5 4 V 40`).join(' ');
 const aux=(side,closed)=>{
   const x=side*60,blade=x-side*3;
   const stem=`M ${x} -20 H ${blade}`;
   return closed?`${stem} V 20 H ${x}`:`${stem} L ${x+side*5} -2 M ${blade} 3 V 20 H ${x}`;
 };
 const main=[[0,3],[1,4],[2,5]];
 sourceParts[key]={
   source:'AdigunElectroCAD',discipline:'Electrical',category:'Protection Devices',family:'Thermal overload relays',
   short:'3RU2126',prefix:'F',manufacturer:'Siemens',model:'3RU2126-4AB0',modelId:'ideal-terminal-block',pins,
   terminals:ids.map((id,i)=>({id,label:pins[i],kind:i<6?'power':'control',direction:i<6?'bidirectional':i%2?'output':'input'})),
   switchedContacts:{released:[...main,[6,7]],energized:[...main,[8,9]]},contactStateProperty:'tripped',
   contactPaths:{released:aux(-1,true)+' '+aux(1,false),energized:aux(-1,false)+' '+aux(1,true)},
   fields:{
     settingA:{type:'number',default:15.2},tripped:{type:'choice',label:'Trip state',default:'false',choices:{false:'Healthy',true:'Tripped'}},
     thermalEnabled:{type:'choice',default:'false',choices:{false:'Manual',true:'Automatic'}},
     overloadFactor:{type:'number',default:1.05},heatingTimeSeconds:{type:'number',default:60},
     coolingTimeSeconds:{type:'number',default:120},resetLevel:{type:'number',default:0.5}
   },
   specifications:{settingA:15.2,settingMinA:11,settingMaxA:16,tripClass:10,auxiliaryNoContacts:1,auxiliaryNcContacts:1},
   datasheet:'https://support.industry.siemens.com/teddatasheet/?caller=SIOS&format=pdf&language=en&mlfbs=3RU2126-4AB0',
   evidence:['IEC 60947-4-1'],labels:points.map(([x,y],i)=>[pins[i],x,y+(y<0?-8:13)]),
   previewBounds:'-75 -59 150 119',
   documentation:'Trip opens 95–96 and closes 97–98. Automatic mode estimates heating from wired motor RMS current. Reset clears the simulated retained heat.'
 };
 parts[key]=[name,'11–16 A',path,points];
}
// ElectroCAD dolCatalog.ts and FunctionalSymbol, revision 37add1103ff1146a39bd0e8f99eb82c0db34da5c.
for(const variant of ['basic','interlocked','siemens']){
 const siemens=variant==='siemens',interlocked=variant!=='basic';
 const key=siemens?'electrocad:iec.motor-starter.01':'electrocad:contactor.three-pole'+(interlocked?'-no-nc':'');
 const name=siemens?'Siemens SIRIUS 3RT2025-1BB40 · 17A/7.5kW':'Three-pole contactor'+(interlocked?' with NO/NC auxiliaries':'');
 const xs=[-40,0,40];
 const points=[...xs.map(x=>[x,-40]),...xs.map(x=>[x,40]),
   ...(siemens?[[-20,-60],[20,-60],[-60,-20],[-60,20]]:[[-60,-20],[-60,20],[60,-20],[60,20]])];
 const pins=['1/L1','3/L2','5/L3','2/T1','4/T2','6/T3','A1','A2','13','14'];
 const ids=['l1-in','l2-in','l3-in','l1-out','l2-out','l3-out','a1','a2','aux-13','aux-14'];
 if(interlocked){const x=siemens?60:80;points.push([x,-20],[x,20]);pins.push('21','22');ids.push('aux-21','aux-22')}
 const path=siemens
   ?'M -16 -47 H -12 C -4 -59 -4 -35 0 -47 C 4 -59 4 -35 12 -47 H 16 M -20 -60 V -47 H -16 M 20 -60 V -47 H 16'
   :'M -60 -20 V -9 M -60 9 V 20 M -64 -9 H -56 V 9 H -64 Z';
 const aux=(x,closed)=>`M ${x} -20 V -5 L ${x+(closed?0:-7)} 5 M ${x} 5 V 20`;
 const starterAux=(side,closed)=>closed
   ?`M ${side*60} -20 H ${side*43} V 20 H ${side*60}`
   :`M ${side*60} -20 H ${side*43} L ${side*52} -2 M ${side*43} 3 V 20 H ${side*60}`;
 const contacts=active=>[
   ...xs.map(x=>`M ${x} -40 V -12 L ${x+(active?0:9)} ${active?8:2} M ${x} 8 V 40`),
   ...(siemens?[starterAux(-1,active),starterAux(1,!active)]:[aux(60,active),...(interlocked?[aux(80,!active)]:[])])
 ].join(' ');
 sourceParts[key]={
   source:'AdigunElectroCAD',discipline:'Electrical',category:'Contactors & Starters',family:'Three-pole contactors',
   short:siemens?'3RT2025':interlocked?'3P NO/NC':'3P NO',prefix:'KM',model:name,
   manufacturer:siemens?'Siemens':undefined,modelId:siemens?'catalog-motor-starter':'contactor-dol-v1',pins,
   terminals:ids.map((id,i)=>({id,label:pins[i],kind:i<6?'power':'control',direction:'bidirectional'})),
   switchedContacts:{released:interlocked?[[10,11]]:[],energized:[[0,3],[1,4],[2,5],[8,9]]},
   contactPaths:{released:contacts(false),energized:contacts(true)},dashedPath:'M -40 -1 H 40',
   fields:{coilVoltageV:{type:'number',default:siemens?24:230},ratedCurrentA:{type:'number',default:siemens?17:18},
     ...(siemens?{coilDc:{type:'choice',default:'true',choices:{true:'DC',false:'AC'}}}:{})},
   specifications:{coilVoltageV:siemens?24:230,ratedCurrentA:siemens?17:18,auxiliaryContacts:interlocked?'1 NO + 1 NC':'1 NO',
     ...(siemens?{nominalVoltageV:400,ratedPowerKw:7.5,coilDc:true}:{})},
   datasheet:siemens?'https://support.industry.siemens.com/teddatasheet/?caller=SIOS&format=pdf&language=en&mlfbs=3RT2025-1BB40':undefined,
   evidence:['IEC 60947-4-1'],labels:points.map(([x,y],i)=>[pins[i],x,y+(y<0?-8:13)]),
   previewBounds:siemens?'-75 -75 150 140':'-75 -60 171 127',
   documentation:`A1/A2 operate all three main poles and the auxiliary contacts together in the ideal ${siemens?'DC':'AC'} coil model.`
 };
 parts[key]=[name,'',path,points];
}
{
 const key='electrocad:supply.control';
 const pinPoints=[[60,-60],[60,60]];
 const path='M 60 -60 H 24 V -18 H 12 M 60 60 H 24 V -8 H 12 M -9 -13 Q -4 -25 0 -13 T 9 -13';
 sourceParts[key]={
   source:'AdigunElectroCAD',discipline:'Electrical',category:'Power Supply',family:'AC supplies',
   short:'Control AC',model:'230 V control supply',prefix:'X',modelId:'control-supply-v1',
   pins:['L','N'],terminals:[{id:'line',label:'L',kind:'control',direction:'output'},{id:'neutral',label:'N',kind:'control',direction:'output'}],
   fields:{voltageV:{type:'number',default:230,label:'Control voltage (V RMS)'},frequencyHz:{type:'number',default:50}},
   specifications:{voltageV:230,frequencyHz:50},evidence:['IEC 60038'],
   circles:[[0,-13,13]],labels:[['L',54,-67],['N',54,73]],previewBounds:'-21 -75 93 157',
   documentation:'Isolated AC control source for ideal coil circuits. The voltage setting is RMS.'
 };
 parts[key]=['230 V control supply','',path,pinPoints];
}
// ElectroCAD dolCatalog.ts, revision 37add1103ff1146a39bd0e8f99eb82c0db34da5c.
for(const [model,contactType,pins,spsType] of [['START','NO',['13','14'],'pushbuttonNO'],['STOP','NC',['21','22'],'pushbuttonNC']]){
 const key=`electrocad:pushbutton.${model.toLowerCase()}-${contactType.toLowerCase()}`;
 const name=`${model} pushbutton (${contactType})`;
 const path='M 0 -23 V -15 M -8 -23 H 8';
 const pinPoints=[[-60,0],[60,0]];
 sourceParts[key]={
   source:'AdigunElectroCAD',discipline:'Electrical',category:'Switches & Pushbuttons',family:'Pushbuttons',
   secondarySource:{name:'AdigunSPs',revision:'5c5426cc350900e8fae6dc468343de4f4e9b5781',model:spsType},
   short:model,prefix:'S',model:name,pins,terminals:pins.map(id=>({id,label:id,kind:'control',direction:'bidirectional'})),
   modelId:'ideal-terminal-block',normallyClosed:contactType==='NC',wiring:[[0,1]],
   knife:{open:'M -60 0 H -11 L 11 -13 M 11 0 H 60',closed:'M -60 0 H 60'},
   fields:{pressed:{type:'choice',label:'Button position',default:'false',choices:{false:'Released',true:'Pressed'}}},
   specifications:{contactType,momentary:true,pressed:false},evidence:['IEC 60947-5-1'],
   labels:[[pins[0],-52,-6],[pins[1],52,-6]],
   documentation:'While Run is active, hold the momentary button in Properties to operate the contact. Button position sets its initial state.'
 };
 parts[key]=[name,contactType,path,pinPoints];
}
// ElectroCAD dolCatalog.ts and FunctionalSymbol, revision 37add1103ff1146a39bd0e8f99eb82c0db34da5c.
{
 const key='electrocad:breaker.three-pole';
 const offsets=[-40,0,40],reach=40;
 const pins=offsets.flatMap(x=>[[x,-reach],[x,reach]]);
 const terminals=offsets.flatMap((_,index)=>[
   {id:`l${index+1}-in`,label:`${index*2+1}/L${index+1}`,kind:'power',direction:'bidirectional'},
   {id:`l${index+1}-out`,label:`${index*2+2}/T${index+1}`,kind:'power',direction:'bidirectional'}
 ]);
 const contact=closed=>offsets.map(x=>`M ${x} ${-reach} V -12 L ${x+(closed?0:9)} ${closed?8:2} M ${x} 8 V ${reach}`).join(' ');
 const path=offsets.map(x=>`M ${x-3} -22 l 6 6 m -6 0 l 6 -6`).join(' ');
 sourceParts[key]={
   source:'AdigunElectroCAD',discipline:'Electrical',category:'Circuit Breakers',family:'Three-pole breakers',
   short:'3P breaker',prefix:'Q',model:'Three-pole circuit breaker',modelId:'ideal-terminal-block',
   pins:terminals.map(terminal=>terminal.label),terminals,wiring:[[0,1],[2,3],[4,5]],
   knife:{open:contact(false),closed:contact(true)},dashedPath:'M -40 -7 H 40',
   fields:{ratedCurrentA:{type:'number',default:18},knifePosition:{type:'choice',label:'Contacts',default:'open',choices:{open:'Open',closed:'Closed'}}},
   specifications:{ratedCurrentA:18,poles:3,closed:false},evidence:['IEC 60947-2'],
   labels:pins.map(([x,y],index)=>[terminals[index].label,x,y+(y<0?-8:15)]),
   previewBounds:'-65 -57 130 120',documentation:'The three mechanically linked contacts open and close together. Time-current coordination is outside the model.'
 };
 parts[key]=['Three-pole circuit breaker','18 A',path,pins];
}
// ElectroCAD windingCatalog.ts and modeledCatalog.ts, revision 37add1103ff1146a39bd0e8f99eb82c0db34da5c.
const powerJunction='electrocad:junction.power';
const sixLeadMotor='electrocad:motor.six-terminal';
{
 const key='electrocad:supply.three-phase';
 const terminals=['l1','l2','l3','pe'].map(id=>({id,label:id.toUpperCase(),kind:id==='pe'?'protective-earth':'power',direction:'output'}));
 const points=[[-40,-40],[0,-40],[40,-40],[60,0]];
 parts[key]=['Three-phase AC supply','','M -46 -12 H 46 V 12 H -46 Z M -40 -40 V -12 M 0 -40 V -12 M 40 -40 V -12 M 60 0 H 46',points];
 sourceParts[key]={
   source:'AdigunElectroCAD',discipline:'Electrical',category:'Power Supply',family:'AC supplies',model:'Three-phase AC supply',
   short:'3-phase AC',prefix:'X',modelId:'three-phase-source-v1',pins:terminals.map(t=>t.label),terminals,
   fields:{voltageV:{type:'number',default:400,label:'Line-to-line voltage (V RMS)'},frequencyHz:{type:'number',default:50}},
   specifications:{voltageV:400,frequencyHz:50},evidence:['IEC 60038'],
   labels:[['3~',0,4],...points.map(([x,y],i)=>[terminals[i].label,x,y-6])],
   documentation:'Ideal balanced three-phase source for the six-terminal motor model.'
 };
}
{
 const offsets=[-40,0,40];
 const terminals=['u1','v1','w1','u2','v2','w2','pe'].map(id=>({
   id,label:id.toUpperCase(),kind:id==='pe'?'protective-earth':'power',direction:'bidirectional'
 }));
 const pins=[...offsets.map(x=>[x,-40]),...offsets.map(x=>[x,40]),[-60,0]];
 const path=offsets.map(x=>`M ${x} -40 V -21 q 14 7 0 14 q 14 7 0 14 q 14 7 0 14 V 40`).join(' ')+' M -60 0 H -54';
 const specifications={resistanceOhm:10,reactanceOhm:10,equivalentCircuitEnabled:false,
   statorResistanceOhm:0,statorReactanceOhm:0,rotorResistanceOhm:0,rotorReactanceOhm:0,
   magnetizingReactanceOhm:0,frequencyHz:50,polePairs:1,slip:0,
   mechanicalTransientEnabled:false,rotorInertiaKgM2:0,loadTorqueNm:0,initialRotorSpeedRpm:0};
 parts[sixLeadMotor]=['Six-terminal balanced winding motor','',path,pins];
 sourceParts[sixLeadMotor]={
   source:'AdigunElectroCAD',discipline:'Electrical',category:'Motors',family:'Three-phase winding motors',
   prefix:'M',short:'6-lead motor',model:'Six-terminal balanced winding motor',modelId:'six-terminal-windings',
   terminals,pins:terminals.map(t=>t.label),specifications,
   fields:Object.fromEntries(Object.entries(specifications).map(([key,value])=>[
     key,typeof value==='boolean'?{type:'choice',default:String(value),choices:{false:'No',true:'Yes'}}:{type:'number',default:value}
   ])),
   dashedPath:'M -38 -31 H 38 Q 54 -31 54 -15 V 15 Q 54 31 38 31 H -38 Q -54 31 -54 15 V -15 Q -54 -31 -38 -31 Z',
   labels:[['M 3~',0,27],...pins.map(([x,y],i)=>[terminals[i].label,x,y+(y>0?12:-6)])],
   previewBounds:'-67 -50 134 108',evidence:['IEC 60034-1'],
   documentation:'Winding connections and current derive from wiring to a balanced three-phase source. Rotor transients use the equivalent circuit, entered inertia and load torque, and 10 ms steps.'
 };
}
{
 const name='Siemens SIMOTICS GP 1LE1003-1CB23-4AA4';
 const sixLead='electrocad:iec.induction-motor.41',fixedDelta='electrocad:iec.induction-motor.01';
 const base=sourceParts[sixLeadMotor];
 const nameplate={nominalVoltageV:400,ratedCurrentA:14.3,ratedPowerKw:7.5,nominalSpeedRpm:1470,
   frequencyHz:50,powerFactor:0.84,efficiencyPercent:90.4};
 const nameplateFields=Object.fromEntries(Object.entries(nameplate).map(([key,value])=>[key,{type:'number',default:value}]));
 const shared={source:'AdigunElectroCAD',discipline:'Electrical',category:'Motors',family:'SIMOTICS GP',
   prefix:'M',manufacturer:'Siemens',model:name,datasheet:'https://media-pim.rubix.com/medias/products/73/94/8843818729473/technicaldatasheet-it0.pdf?attachment=true&v=180831152153+0200',
   evidence:['IEC 60034-1','https://cache.industry.siemens.com/dl/files/362/32182362/att_1163295/v1/EN_1LE1_1FP1_1FP3_1PC1_1PC3_op_Instr_1123.pdf']};
 sourceParts[sixLead]={
   ...base,...shared,short:'SIMOTICS 6-lead',
   fields:{...base.fields,polePairs:{type:'number',default:2}},
   specifications:{...nameplate,starVoltageV:690,starCurrentA:8.3,polePairs:2},
   documentation:base.documentation+' The default winding impedance is an educational assumption. Enter sourced winding values for engineering analysis.'
 };
 parts[sixLead]=[name+' · six leads','7.5 kW',...parts[sixLeadMotor].slice(2)];
 const terminals=[...base.terminals.slice(0,3).map(terminal=>({...terminal,direction:'input'})),base.terminals[6]];
 const points=[[-40,-40],[0,-40],[40,-40],[60,0]];
 const path='M -40 -40 V -23 L -12 -16 M 0 -40 V -20 M 40 -40 V -23 L 12 -16 M 60 0 H 20';
 sourceParts[fixedDelta]={
   ...shared,short:'SIMOTICS Δ',modelId:'catalog-induction-motor',terminals,pins:terminals.map(t=>t.label),
   fields:nameplateFields,specifications:{...nameplate,windingConnection:'Delta'},
   circles:[[0,0,20]],labels:[['M',0,-1],['3~',0,13],...points.map(([x,y],i)=>[terminals[i].label,x,y-7])],
   documentation:'Nominal fixed-delta mode reports the nameplate operating point when connected to a matching three-phase source.'
 };
 parts[fixedDelta]=[name+' · fixed delta','7.5 kW',path,points];
 const dolMotor='electrocad:motor.three-phase';
 const dolRatings={ratedPowerKw:7.5,ratedVoltageV:400,ratedCurrentA:12.5,frequencyHz:50,nominalSpeedRpm:1440};
 sourceParts[dolMotor]={
   source:'AdigunElectroCAD',discipline:'Electrical',category:'Motors',family:'DOL motors',
   model:'Three-phase induction motor',short:'DOL · 7.5 kW',prefix:'M',modelId:'induction-motor-educational-v1',
   terminals,pins:terminals.map(t=>t.label),specifications:dolRatings,evidence:['IEC 60034-1'],
   fields:Object.fromEntries(Object.entries(dolRatings).map(([key,value])=>[key,{type:'number',default:value}])),
   circles:[[0,0,20]],labels:[['M',0,-1],['3~',0,13],...points.map(([x,y],i)=>[terminals[i].label,x,y-7])],
   previewBounds:'-65 -59 138 88',
   documentation:'ElectroCAD DOL educational model with acceleration, coast-down, and starting current.'
 };
 parts[dolMotor]=['Three-phase induction motor','7.5 kW',path,points];
 // ElectroCAD modeledCatalog.ts nominal motor variants.
 for(let variant=2;variant<=40;variant++){
   const index=String(variant).padStart(2,'0'),key='electrocad:iec.induction-motor.'+index;
   const nominalVoltageV=[24,48,110,230,400,480][(variant-1)%6],ratedCurrentA=Number((1.6+variant*2.5).toFixed(1));
   const ratedPowerKw=Number((0.37+variant*0.75).toFixed(2)),nominalSpeedRpm=[750,960,1440,2880][(variant-1)%4];
   const settings={nominalVoltageV,ratedCurrentA,ratedPowerKw,nominalSpeedRpm};
   const model=`Induction motor · ${nominalVoltageV}V/${Math.round(ratedCurrentA)}A`;
   sourceParts[key]={
     source:'AdigunElectroCAD',discipline:'Electrical',category:'Motors',family:'Modeled induction motors',
     model,short:ratedPowerKw+' kW · '+index,prefix:'M',modelId:'catalog-induction-motor',nominalMotorVariant:true,
     terminals,pins:terminals.map(t=>t.label),specifications:settings,evidence:['IEC 60034-1'],
     fields:{...Object.fromEntries(Object.entries(settings).map(([key,value])=>[key,{type:'number',default:value}])),
       frequencyHz:{type:'number',default:50,label:'Rated frequency (Hz)'},
       energized:{type:'choice',default:'false',choices:{false:'Disabled',true:'Enabled'}}},
     circles:[[0,0,20]],labels:[['M',0,-1],['3~',0,13],...points.map(([x,y],i)=>[terminals[i].label,x,y-7])],
     previewBounds:'-65 -59 138 88',
     documentation:'Uses rated current and scales nominal speed by supply frequency and phase order.'
   };
   parts[key]=[model,ratedPowerKw+' kW',path,points];
 }
}
parts[powerJunction]=['Power conductor junction','','',[[0,0]]];
sourceParts[powerJunction]={
 source:'AdigunElectroCAD',discipline:'Electrical',category:'Terminal Blocks',family:'Power junctions',
 model:'Power conductor junction',short:'Junction',prefix:'X',modelId:'ideal-terminal-block',
 pins:['J'],terminals:[{id:'node',label:'J',kind:'power',direction:'bidirectional',position:{x:0,y:0}}],
 circles:[[0,0,4,'currentColor']],previewBounds:'-16 -16 32 32',
 documentation:'All wires attached to J share the same electrical node without introducing impedance.',
 evidence:['IEC 60617 — conductors and connecting devices']
};
const hydraulicSymbols={
 'hydraulic-pump-ported':{
   short:'Pump',path:'M -60 0 H -16 M 60 0 H 16',
   circles:[[0,0,16]],filledPath:'M 14 0 L 4 -6 V 6 Z'
 },
 'hydraulic-cylinder-ported':{
   short:'Cylinder',path:'M -31 -15 H 26 V 13 H -31 Z M -60 -40 V -27 H -22 V -15 M 60 -40 V -27 H 14 V -15 M -5 -15 V 13 M -5 -1 H 43'
 },
 'hydraulic-relief-ported':{
   short:'Relief valve',path:'M -15 -12 H 15 V 12 H -15 Z M -60 0 H -15 M 60 0 H 15 M -10 0 H 10 L 5 -4 M 10 0 L 5 4 M 0 12 V 14 L -4 16 L 4 18 L -4 20 L 0 22 V 24',
   dashedPath:'M -24 0 V -22 H 0 V -12'
 }
};
for(const record of hydraulicDevices){
 const {id,name,terminals,symbolId,simulationModelId,propertiesSchema}=record;
 const {short,path,circles,filledPath,dashedPath}=hydraulicSymbols[symbolId];
 const cylinder=symbolId==='hydraulic-cylinder-ported';
 const pinPoints=terminals.map(({position})=>[Math.sign(position.x)*60,cylinder?-40:0]);
 const key='electrocad:'+id;
 sourceParts[key]={
   source:'AdigunElectroCAD',discipline:'Hydraulics',category:record.category,family:'Hydraulic devices',
   model:short,short,prefix:record.referencePrefix,terminals,pins:terminals.map(t=>t.label),modelId:simulationModelId,
   fields:Object.fromEntries(Object.entries(propertiesSchema).map(([key,value])=>[key,{type:'number',default:value}])),
   specifications:propertiesSchema,evidence:record.standardsReferences,documentation:record.documentation,
   circles,filledPath,dashedPath,previewBounds:'-75 -56 150 92',
   labels:pinPoints.map(([x,y],index)=>[terminals[index].label,x-Math.sign(x)*9,y-7])
 };
 parts[key]=[name,short,path,pinPoints];
}
// ElectroCAD FunctionalSymbol artwork for the calculation models with electrical terminals.
for(const [id,name,short,prefix,settings,path,circles] of [
 ['pump','Hydraulic pump','Pump calc.','HP',{displacementCcPerRev:10,rpm:1000},
   'M -8 9 L 9 0 L -8 -9 Z M -60 -40 H -38 M -60 -20 H -38 M -60 0 H -38 M 60 40 H 38',[[0,0,15]]],
 ['cylinder','Hydraulic cylinder','Cylinder calc.','HC',{pressureBar:100,boreDiameterMm:50},
   'M -24 -12 H 10 V 12 H -24 Z M 10 0 H 28 M -24 0 H 2 M -60 0 H -24 M 28 0 H 60 M 0 60 V 12',[]],
 ['relief-valve','Pressure relief valve','Relief calc.','RV',{pressureBar:100,settingBar:180},
   'M -60 0 H -9 M 9 0 H 60 M -9 -10 L 9 10 M -14 -15 L -7 -9 L -14 -3 L -7 3 M 0 60 V 26',[]]
]){
 const pump=id==='pump',key='electrocad:hydraulic.'+id;
 const pinPoints=pump?[[-60,-40],[-60,-20],[-60,0],[60,40]]:[[-60,0],[60,0],[0,60]];
 const terminals=pump?['L1','L2','L3','PE'].map((label,index)=>({
   id:label.toLowerCase(),label,kind:index===3?'protective-earth':'power',direction:'bidirectional'
 })):[
   {id:'in',label:'IN',kind:'control',direction:'input'},
   {id:'out',label:'OUT',kind:'control',direction:'output'},
   {id:'common',label:'COM',kind:'control',direction:'bidirectional'}
 ];
 sourceParts[key]={
   source:'AdigunElectroCAD',revision:'37add1103ff1146a39bd0e8f99eb82c0db34da5c',
   discipline:'Hydraulics',category:'Pneumatics & Hydraulics',family:'Hydraulic calculation models',
   model:name,short,prefix,terminals,pins:terminals.map(terminal=>terminal.label),modelId:'hydraulic-'+id,
   fields:Object.fromEntries(Object.entries(settings).map(([field,value])=>[field,{type:'number',default:value,min:0}])),
   evidence:['ISO 4413'],documentation:'The result is calculated from the configured engineering inputs.',
   circles,previewBounds:'-75 -58 150 136',
   labels:pinPoints.map(([x,y],index)=>[terminals[index].label,x-Math.sign(x)*10,y-(x===0?10:7)])
 };
 parts[key]=[name,short,path,pinPoints];
}
for(const record of panelHardware){
 const {id,name,symbolId,manufacturerRecord,propertiesSchema}=record;
 const rail=symbolId==='panel-din-rail';
 const plate=symbolId==='panel-mounting-plate';
 const model=manufacturerRecord?.orderCode??'AX mounting plate';
 const {width,height,path}=panelDrawing(symbolId,propertiesSchema);
 const key='electrocad:'+id;
 sourceParts[key]={
   source:'AdigunElectroCAD',discipline:'Engineering',category:record.category,
   family:rail?'DIN rails':plate?'Mounting plates':'Enclosures',manufacturer:manufacturerRecord?.manufacturer??'Rittal',
   model,short:model,prefix:record.referencePrefix,pins:[],terminals:[],panelSymbol:symbolId,
   fields:Object.fromEntries(Object.entries(propertiesSchema).map(([key,value])=>[
     key,typeof value==='boolean'?{type:'choice',default:String(value),choices:{false:'Solid',true:'Perforated'}}:
     {type:typeof value==='number'?'number':'string',default:value}
   ])),
   specifications:propertiesSchema,evidence:manufacturerRecord??record.standardsReferences,documentation:record.documentation,
   previewBounds:`${-width/2-8} ${-height/2-8} ${width+16} ${height+16}`
 };
 parts[key]=[name,model,path,[]];
}
{
 const {id,name,terminals,manufacturerRecord,propertiesSchema,simulationModelId}=finderRelay;
 const {manufacturer,series,orderCode}=manufacturerRecord;
 const key='electrocad:'+id;
 const pinPoints=[[-60,-20],[-60,20],[20,-40],[0,40],[40,40]];
 const path='M -41 -24 H -36 Q -34 -24 -34 -22 V 22 Q -34 24 -36 24 H -41 Q -43 24 -43 22 V -22 Q -43 -24 -41 -24 Z M -40 -8 q 5 4 0 8 q -5 4 0 8 M -60 -20 H -43 M -60 20 H -43 M 20 -40 V -2 M 0 40 V 17 H 5 M 40 40 V 17 H 35';
 const booleanFields={coilDc:{true:'DC',false:'AC'},energized:{true:'Yes',false:'No'}};
 sourceParts[key]={
   source:'AdigunElectroCAD',discipline:'Electrical',category:finderRelay.category,family:'Interface relays',
   manufacturer,model:series,short:'38.51',prefix:finderRelay.referencePrefix,terminals,pins:terminals.map(t=>t.label),
   modelId:simulationModelId,changeover:{common:2,normallyClosed:3,normallyOpen:4},
   fields:Object.fromEntries(Object.entries(propertiesSchema).map(([key,value])=>[
     key,typeof value==='boolean'?{type:'choice',default:String(value),choices:booleanFields[key]}:{type:'number',default:value}
   ])),
   specifications:propertiesSchema,evidence:manufacturerRecord,documentation:finderRelay.documentation,
   labels:pinPoints.map(([x,y],index)=>[terminals[index].label,x,y+(y===40?13:-7)]),
   previewBounds:'-70 -56 126 116'
 };
 parts[key]=[name,orderCode,path,pinPoints];
}
{
 const {id,name,terminals,manufacturerRecord,propertiesSchema,simulationModelId}=controlTransformer;
 const {manufacturer,series,orderCode}=manufacturerRecord;
 const pinPoints=[[-60,-20],[-60,20],[60,-20],[60,20]];
 const windings=[-1,1].map(side=>{
   const turns=Array(6).fill(`q ${side*20} 4 0 8`).join(' ');
   return `M ${side*60} -20 H ${side*25} V -24 H ${side*8} ${turns} H ${side*25} V 20 H ${side*60}`;
 });
 const key='electrocad:'+id;
 sourceParts[key]={
   source:'AdigunElectroCAD',discipline:'Electrical',category:controlTransformer.category,family:'Control transformers',
   manufacturer,model:series,short:orderCode,prefix:controlTransformer.referencePrefix,pins:terminals.map(t=>t.label),
   terminals,modelId:simulationModelId,fields:Object.fromEntries(Object.entries(propertiesSchema).map(([key,value])=>[
     key,{type:'number',default:value}
   ])),
   specifications:propertiesSchema,evidence:manufacturerRecord,documentation:controlTransformer.documentation,
   labels:pinPoints.map(([x,y],index)=>[terminals[index].label,x-Math.sign(x)*8,y-6]),
   voltageLabels:[['primaryVoltageV',-27,-30],['secondaryVoltageV',27,-30]]
 };
 parts[key]=[name,orderCode,[...windings,'M -2 -27 V 27 M 2 -27 V 27'].join(' '),pinPoints];
 // ElectroCAD modeledCatalog.ts control transformer family.
 const modeledTerminals=[
   {id:'p1',label:'P1',kind:'power',direction:'input'},
   {id:'p2',label:'P2',kind:'power',direction:'input'},
   {id:'s1',label:'S1',kind:'control',direction:'output'},
   {id:'s2',label:'S2',kind:'control',direction:'output'}
 ];
 for(let variant=1;variant<=30;variant++){
   const index=String(variant).padStart(2,'0'),type='electrocad:iec.control-transformer.'+index;
   const nominalVoltageV=[24,48,110,230,400,480][(variant-1)%6],ratedCurrentA=Number((1.6+variant*2.5).toFixed(1));
   const primaryVoltageV=[230,400,480][(variant-1)%3],secondaryVoltageV=[12,24,48,110][(variant-1)%4];
   const settings={nominalVoltageV,ratedCurrentA,primaryVoltageV,secondaryVoltageV,loadPercent:0};
   const model=`Control transformer · ${nominalVoltageV}V/${Math.round(ratedCurrentA)}A`;
   sourceParts[type]={
     source:'AdigunElectroCAD',discipline:'Electrical',category:'Transformers',family:'Control transformers',
     model,short:primaryVoltageV+'→'+secondaryVoltageV+' V · '+index,prefix:'T',modelId:simulationModelId,
     pins:modeledTerminals.map(t=>t.label),terminals:modeledTerminals,
     fields:Object.fromEntries(Object.entries(settings).map(([key,value])=>[key,{type:'number',default:value}])),
     specifications:settings,evidence:['IEC 61558-2-2'],
     labels:pinPoints.map(([x,y],i)=>[modeledTerminals[i].label,x-Math.sign(x)*8,y-6]),
     voltageLabels:sourceParts[key].voltageLabels,previewBounds:'-76 -42 152 86',
     documentation:'The configured winding voltages and load determine an ideal secondary-voltage signal.'
   };
   parts[type]=[model,'',parts[key][2],pinPoints];
 }
}
// Original bridge arm rotated -45° and reflected into the four quadrants.
const bridgeArms=[[-1,-1],[-1,1],[1,-1],[1,1]].map(([sx,sy])=>{
 const at=(x,y)=>{
   const localX=sx*(12+(x+y)*Math.SQRT1_2);
   const localY=sy*(12+(y-x)*Math.SQRT1_2);
   return `${localX.toFixed(4)} ${localY.toFixed(4)}`;
 };
 return `M ${at(-17,0)} L ${at(-9,0)} M ${at(9,0)} L ${at(17,0)} M ${at(-9,-3)} L ${at(9,-3)} L ${at(9,3)} L ${at(-9,3)} Z`;
}).join(' ');
const measurementSymbols={
 'sensor-omron-e2e-m12':{
   short:'E2E-X5MB1D12-M1',family:'Proximity sensors',pinPoints:[[-60,-20],[-60,20],[60,0]],
   path:'M -21 -26 H 21 Q 24 -26 24 -23 V 23 Q 24 26 21 26 H -21 Q -24 26 -24 23 V -23 Q -24 -26 -21 -26 Z M -60 -20 H -24 M -60 20 H -24 M 60 0 H 24 M -4 -6 Q 5 0 -4 6 M 3 -10 Q 17 0 3 10',
   circles:[[-13,0,3]]
 },
 'sensor-load-cell-four-wire':{
   short:'4-wire load cell',family:'Load cells',pinPoints:[[-60,-40],[-60,40],[60,0],[-60,0]],
   path:'M -60 -40 H -38 V -24 H 0 M -60 40 H -38 V 24 H 0 M 60 0 H 24 M -60 0 H -24 '+bridgeArms,
   previewBounds:'-72 -53 144 106'
 },
 'sensor-ct-window':{
   short:'Window CT',pinPoints:[[60,-60],[60,60]],
   path:'M -18 -25 V 25 M 60 -60 H 47 V -16 M 60 60 H 47 V 16 M 1 -11 V 11 M 47 -16 H 8 q 12 4 0 8 q 12 4 0 8 q 12 4 0 8 q 12 4 0 8 H 47',
   circles:[[-18,0,13]],previewBounds:'-40 -69 118 145'
 },
 'sensor-pt100-two-lead':{
   short:'Pt100',pinPoints:[[-60,0],[60,0]],
   path:'M -18 -8 H 18 V 8 H -18 Z M -60 0 H -18 M 18 0 H 60 M -11 13 L 11 -13 H 18',
   labels:[['Pt100',0,-17]]
 },
 'sensor-thermocouple-two-lead':{
   short:'Type K',pinPoints:[[-60,0],[60,0]],
   path:'M -60 0 H -25 L 0 22 L 25 0 H 60',circles:[[0,22,3]]
 }
};
function wiredProximityProfile(positive,negative,output,maximumDistanceMm){
 return {
   modelId:'wired-inductive-sensor',
   proximitySwitch:{positive,negative,output,maximumDistanceMm,supply:{minimumVoltageV:10,maximumVoltageV:30}},
   fields:{
     detected:{type:'choice',default:'false',label:'Target present',choices:{false:'No',true:'Yes'}},
     targetDistanceMm:{type:'number',default:0,min:0,label:'Target distance (mm)'}
   },
   documentation:'The normally open PNP output sources the supply rail when powered and a standard ferrous target is within the specified operating distance. The ideal output excludes hysteresis, output voltage drop and current limiting.'
 };
}
// ElectroCAD functionalCatalog three-terminal instrumentation symbols.
for(const [id,name,modelId,short,family,path,decoration,propertiesSchema,standard] of [
 ['sensor.pt100','RTD / PT100 temperature sensor','sensor-pt100','Pt100 RTD','Temperature sensors',
   'M -22 -12 H 22 Q 25 -12 25 -9 V 9 Q 25 12 22 12 H -22 Q -25 12 -25 9 V -9 Q -25 -12 -22 -12 Z',
   {labels:[['PT',0,5]]},{temperatureC:20},'IEC 60751'],
 ['sensor.thermocouple','Type K thermocouple','sensor-thermocouple','Type K','Temperature sensors',
   'M -24 -12 V 12 M 24 -12 V 12 M -16 -12 L 16 12',
   {circles:[[0,0,4]]},{temperatureC:20,referenceJunctionC:0},'IEC 60584'],
 ['sensor.load-cell','Load cell','sensor-load-cell','Load cell','Load cells',
   'M -25 -10 H 25 M -16 10 H 16 M -12 -10 L -6 10 M 12 -10 L 6 10',
   {},{forceN:500,capacityN:1000},'IEC 60688']
]){
 const key='electrocad:'+id;
 const pinPoints=[[-60,-20],[60,0],[-60,20]];
 const terminals=[
   {id:'supply',label:'+24 V',kind:'control',direction:'input'},
   {id:'signal',label:'SIG',kind:'control',direction:'output'},
   {id:'common',label:'0 V',kind:'control',direction:'bidirectional'}
 ];
 sourceParts[key]={
   source:'AdigunElectroCAD',revision:'37add1103ff1146a39bd0e8f99eb82c0db34da5c',
   discipline:'Engineering',category:'Advanced Sensors & Instrumentation',family,
   model:name,short,prefix:'B',modelId,terminals,pins:terminals.map(terminal=>terminal.label),
   fields:Object.fromEntries(Object.entries(propertiesSchema).map(([field,value])=>[field,{type:'number',default:value}])),
   evidence:[standard],previewBounds:'-70 -45 140 90',...decoration,
   labels:[...(decoration.labels??[]),['+24 V',-48,-28],['SIG',48,-8],['0 V',-48,34]]
 };
 const leads=id==='sensor.load-cell'?'M -60 -20 H -34 V -10 H -25 M -60 20 H -34 V 10 H -16 M 25 -10 H 34 V 0 H 60':
   'M -60 -20 H -34 V -8 H -24 M -60 20 H -34 V 8 H -24 M 24 0 H 60';
 parts[key]=[name,short,path+' '+leads,pinPoints];
}
{
 const key='electrocad:sensor.current-transformer',name='Current transformer';
 const pinPoints=[[-60,-40],[-60,-20],[-60,20],[-60,40],[60,0]];
 const terminals=['L1','L2','L3','PE'].map((label,index)=>({
   id:label.toLowerCase(),label,kind:index===3?'protective-earth':'power',direction:'bidirectional'
 }));
 terminals.push({id:'signal',label:'I₂ A',kind:'control',direction:'output'});
 sourceParts[key]={
   source:'AdigunElectroCAD',revision:'37add1103ff1146a39bd0e8f99eb82c0db34da5c',
   discipline:'Engineering',category:'Advanced Sensors & Instrumentation',family:'Current transformers',
   model:name,short:'CT · I₂ A',prefix:'TA',modelId:'sensor-current-transformer',
   terminals,pins:terminals.map(terminal=>terminal.label),
   fields:{primaryA:{type:'number',default:50,min:0},ratedPrimaryA:{type:'number',default:100,min:0}},
   evidence:['IEC 61869-2'],circles:[[0,-7,14]],previewBounds:'-70 -55 140 110',
   labels:[['CT',0,13],...pinPoints.map(([x,y],index)=>[terminals[index].label,x-Math.sign(x)*12,y-6])]
 };
 parts[key]=[name,'CT','M -28 -7 H 28 M 14 0 H 60 M -60 -40 H -36 V -7 H -28 M -60 -20 H -42 M -60 20 H -42 M -60 40 H -42',pinPoints];
}
for(const record of physicalMeasurements){
 const {id,name,symbolId,terminals,propertiesSchema,simulationModelId}=record;
 const {short,pinPoints,path,circles,previewBounds,labels=[],family}=measurementSymbols[symbolId];
 const key='electrocad:'+id;
 const ct=symbolId==='sensor-ct-window';
 sourceParts[key]={
   source:'AdigunElectroCAD',discipline:'Engineering',category:record.category,
   family:family??(ct?'Current transformers':'Temperature probes'),manufacturer:record.manufacturerRecord?.manufacturer,model:short,short,
   prefix:record.referencePrefix,pins:terminals.map(pin=>pin.label),terminals,modelId:simulationModelId,
   fields:Object.fromEntries(Object.entries(propertiesSchema).map(([key,value])=>[
     key,typeof value==='boolean'?{type:'choice',default:String(value),choices:{false:'No',true:'Yes'}}:
     {type:typeof value==='number'?'number':'string',default:value}
   ])),
   specifications:propertiesSchema,documentation:record.documentation,
   evidence:record.manufacturerRecord??record.standardsReferences,circles,previewBounds,
   labels:[...labels,...pinPoints.map(([x,y],index)=>[terminals[index].label,x-Math.sign(x)*8,y+(ct&&y>0?13:-6)])],
   ...(id==='omron.e2e-x5mb1d12-m1'?wiredProximityProfile('supply','common','signal',4):{})
 };
 parts[key]=[name,short,path,pinPoints];
}
for(const record of physicalConnectors){
 const {id,name,symbolId,terminals,manufacturerRecord,propertiesSchema}=record;
 const {manufacturer,series,orderCode}=manufacturerRecord;
 const matingFace=symbolId==='terminal-m12-male-5';
 const pinPoints=terminals.map(({position:{x,y}})=>[
   Math.sign(x)*(matingFace?40:60),Math.sign(y)*(matingFace?40:20)
 ]);
 const path=matingFace?'M -9 57 A 58.5 58.5 0 1 1 9 57 v -9 h -18 z':'M -60 -20 H 60 M -60 20 H 60';
 const key='electrocad:'+id;
 sourceParts[key]={
   source:'AdigunElectroCAD',discipline:'Electrical',category:record.category,
   family:matingFace?'Circular connectors':'Double-level terminals',manufacturer,model:series,
   package:matingFace?'Male mating face':'Schematic',short:orderCode,prefix:record.referencePrefix,
   terminals,pins:terminals.map(t=>t.label),modelId:'ideal-terminal-block',
   wiring:matingFace?[]:[[0,1],[2,3]],
   fields:Object.fromEntries(Object.entries(propertiesSchema).map(([key,value])=>[key,{type:'number',default:value}])),
   specifications:propertiesSchema,evidence:manufacturerRecord,documentation:record.documentation,
   circles:matingFace?pinPoints.map(([x,y])=>[x,y,4.5]):[[0,-20,3,'currentColor'],[0,20,3,'currentColor']],
   labels:pinPoints.map(([x,y],index)=>[terminals[index].label,x-Math.sign(x)*10,y-7]),
   previewBounds:matingFace?'-65 -65 130 130':undefined
 };
 parts[key]=[name,orderCode,path,pinPoints];
}
{
 const key='electrocad:motor.stepper-bipolar-four-wire';
 const name='Bipolar stepper motor · four wire';
 const pins=['A+','A−','B+','B−'];
 const points=[[-60,-20],[60,-20],[-60,20],[60,20]];
 const terminals=['a-plus','a-minus','b-plus','b-minus'].map((id,index)=>({
   id,label:pins[index],kind:'power',direction:'bidirectional'
 }));
 // ElectroCAD FunctionalSymbol: two separately drawn winding paths.
 const windings='M -60 -20 H -47 V -13 H -12 q 4 -9 8 0 q 4 -9 8 0 q 4 -9 8 0 H 47 V -20 H 60 M -60 20 H -47 V 13 H -12 q 4 9 8 0 q 4 9 8 0 q 4 9 8 0 H 47 V 20 H 60';
 sourceParts[key]={
   source:'AdigunElectroCAD',revision:'37add1103ff1146a39bd0e8f99eb82c0db34da5c',
   discipline:'Electrical',category:'Motors',family:'Stepper motors',model:name,short:'Stepper · 4 leads',
   prefix:'M',pins,terminals,datasheet:'https://cdn.automationdirect.com/static/manuals/surestepmanual/stp_mtr_ds.pdf',
   documentation:'Two isolated phase windings for schematic drafting. Motion, torque, and driver current are outside the source model’s scope.',
   circles:[[0,0,25]],labels:[['M',0,4],...points.map(([x,y],index)=>[pins[index],x-Math.sign(x)*8,y-5])],
   previewBounds:'-70 -36 140 72'
 };
 parts[key]=[name,'',windings,points];
}
for(const record of physicalMotors){
 const {id,name,symbolId,terminals,manufacturerRecord,propertiesSchema}=record;
 const {manufacturer,series,orderCode}=manufacturerRecord;
 const servo=symbolId==='motor-sureservo2-absolute';
 const ac=symbolId==='motor-bodine-psc';
 const pinPoints=terminals.map(({position},index)=>[
   Math.sign(position.x)*60,
   servo?(index<4?[-40,-20,20,40][index]:(index-7)*20):Math.round(position.y/20)*20
 ]);
 const leads=pinPoints.map(([x,y],index)=>{
   if(servo){
     if(x>0)return `M ${x} ${y} H 35`;
     return `M ${x} ${y} H -43 V ${[-16,-8,8,16][index]} H ${index===0||index===3?-24:-30}`;
   }
   const {x:originalX,y:originalY}=terminals[index].position;
   const bend=Math.sign(x)*52;
   return `M ${x} ${y} H ${bend} V ${originalY} H ${originalX}`;
 });
 const symbolPath=servo
   ?'M 6 0 H 18 M 21 -66 H 32 Q 35 -66 35 -63 V 63 Q 35 66 32 66 H 21 Q 18 66 18 63 V -63 Q 18 -66 21 -66 Z'
   :ac
     ?'M -47 -16 H -15 M -47 0 H -22 M -47 16 H -15 M 22 0 H 47'
     :'M -47 -12 H -17 M -47 12 H -17 M 21 0 H 47 M -7 7 H 7 M -7 11 H -4 M -1 11 H 2 M 5 11 H 7';
 const key='electrocad:'+id;
 const labels=servo?[['M',-13,4],['E',26,4]]:ac?[['M',0,-2],['1~',0,11]]:[['M',0,1]];
 sourceParts[key]={
   source:'AdigunElectroCAD',discipline:'Electrical',category:record.category,
   family:servo?'Servo motors':'Gearmotors and DC motors',manufacturer,model:series,
   short:orderCode,prefix:record.referencePrefix,pins:terminals.map(pin=>pin.label),terminals,
   fields:Object.fromEntries(Object.entries(propertiesSchema).map(([key,value])=>[
     key,{type:typeof value==='number'?'number':'string',default:value}
   ])),
   specifications:propertiesSchema,evidence:manufacturerRecord,documentation:record.documentation,
   circles:[servo?[-13,0,19]:[0,0,ac?22:21]],previewBounds:'-76 -73 152 146',
   labels:[...labels,...pinPoints.map(([x,y],index)=>[terminals[index].label,x-Math.sign(x)*7,y-4])]
 };
 parts[key]=[name,orderCode,[symbolPath,...leads].join(' '),pinPoints];
}
for(const record of festoValveCatalog){
 const {id,name,symbolId,terminals,manufacturerRecord,propertiesSchema,simulationModelId}=record;
 const fiveWay=symbolId==='pneumatic-vovg-five-way';
 const supplyOpen=symbolId==='pneumatic-vovg-no';
 const geometry=festoValveGridLeads(fiveWay);
 const pinPoints=geometry.map(({to})=>[to.x,to.y]);
 const leads=geometry.map(({from,to})=>from.vertical
   ?`M ${from.x} ${from.y} V ${(from.y+to.y)/2} H ${to.x} V ${to.y}`
   :`M ${from.x} ${from.y} H ${(from.x+to.x)/2} V ${to.y} H ${to.x}`);
 const cell=(x,open)=>{
   const port=x+(open?-11:11);
   const arrow=open
     ?`M ${port} 20 L ${x} -20 M ${x-5} -14 L ${x} -20 L ${x+5} -14`
     :`M ${x} -20 L ${port} 20 M ${port-5} 14 L ${port} 20 L ${port+5} 14`;
   return arrow+` M ${x+(open?11:-11)} 20 v -4 M ${x+(open?7:-15)} 16 h 8`;
 };
 const ports=fiveWay
   ?'M 8 -36 V -20 M 32 -36 V -20 M 6 20 V 38 M 20 20 V 38 M 34 20 V 38 M 20 20 L 32 -20 M 8 -20 L 6 20 M 28 -15 L 32 -20 L 33 -14 M 2 14 L 6 20 L 10 14 M 34 20 V 16 M 30 16 H 38 M -16 20 L -28 -20 M -4 -20 L -2 20 M -29 -14 L -28 -20 L -23 -15 M -6 14 L -2 20 L 2 14 M -30 20 V 16 M -34 16 H -26'
   :`M 20 -36 V -20 M 9 20 V 38 M 31 20 V 38 ${cell(20,supplyOpen)} ${cell(-16,!supplyOpen)}`;
 const path=['M -34 -20 H 38 V 20 H -34 Z M 2 -20 V 20 M -52 -11 H -34 M -52 11 H -34 M 38 0 l 3 -5 3 10 3 -10 3 5',ports,...leads].join(' ');
 const {manufacturer,series,orderCode,topology}=manufacturerRecord;
 const key='electrocad:'+id;
 sourceParts[key]={
   source:'AdigunElectroCAD',discipline:'Pneumatics',category:record.category,family:series,
   manufacturer,model:name.split(' · ')[1],short:orderCode,prefix:record.referencePrefix,
   terminals,pins:terminals.map(t=>t.label),modelId:simulationModelId,valveTopology:topology,
   fields:Object.fromEntries(Object.entries(propertiesSchema).map(([key,value])=>[
     key,typeof value==='boolean'?{type:'choice',default:String(value),choices:{true:'DC',false:'AC'}}:
     {type:typeof value==='number'?'number':'string',default:value}
   ])),
   specifications:propertiesSchema,evidence:manufacturerRecord,documentation:record.documentation,
   labels:pinPoints.map(([x,y],index)=>[terminals[index].label,x+(x<0?-8:0),y+(y>20?15:-6)]),
   previewBounds:'-80 -77 144 156'
 };
 parts[key]=[name,orderCode,path,pinPoints];
}
for(const record of switchgear){
 const {id,name,symbolId,terminals,manufacturerRecord,propertiesSchema}=record;
 const {manufacturer,series,orderCode,topology}=manufacturerRecord;
 const poles=topology.closed.length;
 const offsets=Array.from({length:poles},(_,index)=>(index-(poles-1)/2)*40);
 const reach=60;
 const pinPoints=offsets.flatMap(x=>[[x,-reach],[x,reach]]);
 const contact=closed=>offsets.map(x=>
   `M ${x} ${-reach} V -12 L ${x+(closed?0:9)} ${closed?8:2} M ${x} 8 V ${reach}`
 ).join(' ');
 const neutralTerminals=new Set(topology.neutralTerminals);
 const disconnector=symbolId.startsWith('switch-disconnector-');
 const path=offsets.flatMap((x,index)=>disconnector||neutralTerminals.has(terminals[index*2].id)?[]:[
   `M ${x-3} -22 l 6 6 m -6 0 l 6 -6`
 ]).join(' ');
 const key='electrocad:'+id;
 const fields=Object.fromEntries(Object.entries(propertiesSchema)
   .filter(([key])=>!['closed','neutralSide','switchedNeutral'].includes(key))
   .map(([key,value])=>[key,{type:typeof value==='number'?'number':'string',default:String(value)}]));
 fields.knifePosition={type:'choice',label:'Contacts',default:propertiesSchema.closed?'closed':'open',choices:{closed:'Closed',open:'Open'}};
 sourceParts[key]={
   source:'AdigunElectroCAD',discipline:'Electrical',category:record.category,family:series,
   manufacturer,model:name.split(' · ')[0],short:orderCode,prefix:record.referencePrefix,
   modelId:'ideal-terminal-block',schematic:symbolId,previewBounds:`${offsets[0]-34} -86 ${offsets.at(-1)-offsets[0]+68} 180`,
   pins:terminals.map(terminal=>terminal.label),terminals,
   labels:pinPoints.map(([x,y],index)=>[terminals[index].label,x,y+(y<0?-8:15)]),
   wiring:topology.closed.map(pair=>pair.map(id=>terminals.findIndex(terminal=>terminal.id===id))),
   knife:{open:contact(false),closed:contact(true)},fields,
   dashedPath:poles>1?`M ${offsets[0]} -7 H ${offsets.at(-1)}`:undefined,
   evidence:manufacturerRecord,specifications:propertiesSchema,documentation:record.documentation,
   // The separate modeledCatalog entry describes this same Siemens order code.
   ...(id==='siemens.5sy6332-7'?{
     datasheet:'https://mall.industry.siemens.com/mall/en/de/Catalog/Product/5SY6332-7',
     keywords:'SENTRON 5SY6332-7 industrial miniature breaker iec.industrial-miniature-breaker.01'
   }:{})
 };
 parts[key]=[name,orderCode,path,pinPoints];
}

export function contactsClosed(source,properties,runtime){
 if(source.modelId==='catalog-circuit-breaker')return String(properties?.closed??false)==='true';
 if(source.modelId==='catalog-feed-through-terminal')return String(properties?.continuityClosed??source.fields.continuityClosed.default)==='true';
 if(source.modelId==='catalog-selector-switch')return String(properties?.closed??source.fields.closed.default)==='true';
 if(source.gridTie){
   const present=String(properties?.gridPresent??source.fields.gridPresent.default)==='true';
   const difference=properties?.frequencyDifferenceHz??source.fields.frequencyDifferenceHz.default;
   return present&&difference!==''&&Math.abs(Number(difference))<=0.2;
 }
 if(source.normallyClosed!==undefined)return source.normallyClosed!==(runtime??(String(properties?.pressed)==='true'));
 return (properties?.knifePosition??source.fields?.knifePosition?.default)==='closed';
}

for(const record of [...omronEncoderCatalog,...hbkLoadCellCatalog]){
 const {id,name,terminals,manufacturerRecord,propertiesSchema,symbolId,simulationModelId}=record;
 const {manufacturer,series,orderCode}=manufacturerRecord;
 const differential=symbolId==='sensor-encoder-differential';
 const bridge=symbolId==='sensor-load-cell-bridge';
 const pinPoints=terminals.map(({id})=>{
   const {x,y}=bridge?loadCellBridgeGridLeads.find(lead=>lead.id===id).to:encoderGridTerminalPosition(differential,id);
   return [x,y];
 });
 const leads=bridge?loadCellBridgeGridLeads.map(({from,to})=>
   `M ${from.x} ${from.y} H ${(from.x+to.x)/2} V ${to.y} H ${to.x}`
 ):pinPoints.map(([x,y])=>`M ${x} ${y} H ${Math.sign(x)*(differential?25:24)}`);
 const path=bridge
   ?'M 0 -20 L 22 0 L 0 20 L -22 0 Z M -47 -26 H 0 V -20 M -47 10 H -34 V -26 M -47 -8 H -29 V 28 H 0 V 20 M -47 28 H -29 M 47 -26 H 30 V 0 H 22 M 47 -8 H 36 V 33 H -22 V 0 M 47 10 H 38'
   :differential
     ?'M -22 -67 H 22 Q 25 -67 25 -64 V 44 Q 25 47 22 47 H -22 Q -25 47 -25 44 V -64 Q -25 -67 -22 -67 Z M -4 -46 h 5 v -8 h 7 v 8 h 5 M -4 -6 h 5 v -8 h 7 v 8 h 5 M -4 34 h 5 v -8 h 7 v 8 h 5'
     :'M -21 -31 H 21 Q 24 -31 24 -28 V 28 Q 24 31 21 31 H -21 Q -24 31 -24 28 V -28 Q -24 -31 -21 -31 Z M -10 5 v -10 h 7 v 10 h 7 v -10 h 6';
 const fullPath=[path,...leads].join(' ');
 const key='electrocad:'+id;
 const numericFields=Object.fromEntries(Object.entries(propertiesSchema).map(([key,value])=>[
   key,{type:typeof value==='number'?'number':'string',default:value}
 ]));
 sourceParts[key]={
   source:'AdigunElectroCAD',discipline:'Engineering',category:record.category,
   family:bridge?'Load cells':'Rotary encoders',manufacturer,model:orderCode,
   short:bridge?`${series} ${propertiesSchema.capacityKg}kg`:orderCode.replace('E6B2-',''),
   prefix:record.referencePrefix,pins:terminals.map(pin=>pin.label),terminals,modelId:simulationModelId,
   fields:numericFields,specifications:propertiesSchema,evidence:manufacturerRecord,
   documentation:record.documentation,previewBounds:'-72 -77 144 145',
   dashedPath:differential?'M -25 -30 H 25 M -25 10 H 25':undefined,
   circles:bridge?[[-34,-26,2,'currentColor'],[-29,28,2,'currentColor'],[35,10,3]]:differential?[]:[[0,0,17]],
   labels:pinPoints.map(([x,y],index)=>[terminals[index].label,x-Math.sign(x)*12,y-4])
 };
 parts[key]=[name,orderCode,fullPath,pinPoints];
}
for(const terminal of spsTerminals){
 const terminals=terminal.pins.map((id,index)=>({id,label:id,kind:'passive',x:terminal.pinPoints[index][0],y:terminal.pinPoints[index][1]}));
 sourceParts[terminal.id]={...terminal,terminals,fields:{marking:{type:'string',default:'',maximumLength:40}}};parts[terminal.id]=[terminal.caption,terminal.model,terminal.path,terminal.pinPoints];
}
parts[sm1223.id]=['Siemens SM 1223 · 8 DI / 8 DQ',sm1223.package,sm1223.path,sm1223.pinPoints];
export {sourceParts};
for(const entry of simulatorOmronSwitches){
 const id='simulator:'+entry.id,order=entry.manufacturerPartNumber;
 const pins=['1','2','3','4'],points=[[60,20],[-60,20],[60,-20],[-60,-20]];
 const path='M -60 -20 H 60 M -60 20 H 60 M 0 -20 V -9 M 0 20 V 7 M 20 -8 V 8 M 20 0 H 30';
 const name='Omron '+order+' · Tactile switch';
 sourceParts[id]={
   source:'AdigunSimulator',revision:'af52164a13a38ccab4f69950ea689ddda0e143ca',discipline:'Electronics',
   category:'Switches & Pushbuttons',family:'Omron B3F tactile switches',manufacturer:entry.manufacturer,
   model:name,short:order,prefix:'SW',modelId:'ideal-terminal-block',pins,
   terminals:pins.map(id=>({id,label:id,name:'Terminal '+id})),package:entry.package,
   normallyClosed:false,contactStateProperty:'pressed',
   switchedContacts:{released:[[0,1],[2,3]],energized:[[0,1],[2,3],[0,2]]},
   contactPaths:{released:'M 0 7 L 11 -4',energized:'M 0 7 V -9'},
   fields:{pressed:{type:'choice',label:'Button position',default:'false',choices:{false:'Released',true:'Pressed'}},
     marking:{type:'string',default:'',maximumLength:40}},
   specifications:{...Object.fromEntries(entry.ratings.map(r=>[r.name,{value:r.value,unit:r.unit}])),
     'Package drawing':entry.packageEvidence.drawing,Datasheet:entry.packageEvidence.sourceUrl},
   labels:points.map(([x,y],i)=>[pins[i],x*.86,y-7]),previewBounds:'-74 -39 148 77',
   documentation:'Terminals 1–2 and 3–4 are permanently paired. Pressing the spring-return actuator closes the circuit between the two pairs. The editor models ideal settled continuity.'
 };
 parts[id]=[name,order,path,points];
}
{
 const base='simulator:omron.b3f-1000',id='simulator:input.b3f-1000-sample-sequence',name='Omron B3F-1000 · Sampled pushbutton';
 sourceParts[id]={...sourceParts[base],revision:'35e9dee2a628e47568270b56251c8bd4d6b07563',
   model:name,short:'Sampled B3F-1000',fields:{
     samples:{type:'string',label:'Binary sample sequence',default:'0,1,0,1,1,1,0,0,0,1,1,1',maximumLength:799},
     sampleRateHz:{type:'number',label:'Sample rate (Hz)',default:1000,min:1,max:100000}
   },
   documentation:'The sampled button model keeps the physical terminal pairs and sends the configured binary contact sequence to the connected debounce controller during Run.'};
 const [, ,path,points]=parts[base];
 parts[id]=[name,'Samples 0,1,0,1,1,1,0,0,0,1,1,1; Rate 1000 Hz',path,points];
}
for(const entry of simulatorKingbrightDisplays){
 const id='simulator:'+entry.id,order=entry.manufacturerPartNumber;
 const pins=Object.keys(entry.symbolPinMap),segments=['7','6','4','2','1','9','10','5'];
 const points=pins.map(pin=>pin==='3'?[80,-40]:pin==='8'?[80,40]:[-80,(segments.indexOf(pin)-4)*20]);
 const path='M -39 -99 H 39 V 83 H -39 Z M -15 -34 H 15 M -15 -4 H 15 M -15 26 H 15 M -18 -29 V -9 M 18 -29 V -9 M -18 1 V 21 M 18 1 V 21 '+
   points.map(([x,y])=>'M '+x+' '+y+' H '+Math.sign(x)*39).join(' ');
 const forwardVoltage=entry.ratings.find(rating=>rating.name==='Typical forward voltage at 10 mA and 25 °C').value;
 const name='Kingbright '+order+' · Seven-segment display';
 sourceParts[id]={
   source:'AdigunSimulator',revision:'af52164a13a38ccab4f69950ea689ddda0e143ca',discipline:'Electronics',
   category:'Displays',family:'Kingbright SA/SC56',manufacturer:entry.manufacturer,model:name,short:order,prefix:'DISP',
   modelId:'simulator-kingbright-display',pins,terminals:pins.map(pin=>({id:pin,label:entry.symbolPinLabels[pin],name:entry.symbolPinMap[pin]})),
   commonAnode:entry.symbolPinMap['3']==='Common anode',forwardVoltage,
   wiring:[[pins.indexOf('3'),pins.indexOf('8')]],fields:{marking:{type:'string',default:'',maximumLength:40}},
   specifications:{...Object.fromEntries(entry.ratings.map(r=>[r.name,{value:r.value,unit:r.unit}])),
     'Series resistance for nominal test':{value:Number(((5-forwardVoltage)/.01).toFixed(6)),unit:'Ω'},
     Datasheet:entry.datasheet.url,'Package drawing':entry.packageEvidence.drawing},
   package:entry.package,circles:[[25,26,3,'currentColor']],
   labels:points.map(([x,y],i)=>[entry.symbolPinLabels[pins[i]],x*.84,y-6]),previewBounds:'-94 -107 188 200',
   documentation:'Run reads one wired segment at the nominal 5 V and 10 mA test point. Common pins share continuity. Brightness and multiplexing are outside this model.'
 };
 parts[id]=[name,order,path,points];
}
for(const entry of simulatorRs485){
 const id='simulator:'+entry.id,order=entry.manufacturerPartNumber,pins=Object.keys(entry.symbolPinMap);
 const half=pins.length/2,top=-Math.floor(half/2)*20,bottom=top+(half-1)*20;
 const points=pins.map((_,i)=>[i<half?-100:100,top+(i<half?i:pins.length-1-i)*20]);
 const path='M -62 '+(top-14)+' H 62 V '+(bottom+14)+' H -62 Z M -26 -20 L -26 6 L -4 -7 Z M 26 -6 L 26 20 L 4 7 Z '+
   points.map(([x,y])=>'M '+x+' '+y+' H '+Math.sign(x)*62).join(' ');
 const range=entry.ratings.find(r=>r.name==='operating supply voltage');
 sourceParts[id]={
   source:'AdigunSimulator',revision:'af52164a13a38ccab4f69950ea689ddda0e143ca',discipline:'Electronics',
   category:'Interface ICs',family:'TI HVD308x RS-485',manufacturer:entry.manufacturer,model:'TI '+order+' · RS-485 transceiver',
   short:order,prefix:'U',modelId:'simulator-hvd-rs485',pins,package:entry.package,
   terminals:pins.map(pin=>({id:pin,label:entry.symbolPinMap[pin],name:entry.symbolPinMap[pin],kind:entry.pinElectricalTypes[pin]})),
   rs485Range:{min:range.minimum,max:range.maximum},
   fields:{marking:{type:'string',default:'',maximumLength:40}},
   specifications:{...Object.fromEntries(entry.ratings.map(r=>[r.name,r.value!==undefined?{value:r.value,unit:r.unit}:
     r.minimum!==undefined?r.minimum+'–'+r.maximum+' '+r.unit:r.maximum+' '+r.unit+' max'])),Datasheet:entry.datasheet.url,
     'Pin diagram':entry.packageEvidence?.drawing??entry.package},
   labels:points.map(([x,y],i)=>[pins[i]+' '+entry.symbolPinMap[pins[i]],x*.79,y-5]),
   previewBounds:'-121 '+(top-23)+' 242 '+(bottom-top+46),
   documentation:'Reports supply and driver/receiver enable state from wired logic levels. Bus signaling and timing are outside the model.'
 };
 parts[id]=[sourceParts[id].model,order,path,points];
}
for(const [sourceId,order,pack,zener,names,datasheetIndex] of simulatorNexperiaDiodes.rows){
 const id='simulator:'+sourceId,pins=names.map((_,i)=>String(i+1));
 const roles=names.map(name=>name==='Anode'||name==='A'?'A':name==='Cathode'||name==='K'?'K':'NC');
 const positions={A:[-60,0],K:[60,0],NC:[0,40]};
 const points=roles.map(role=>positions[role]);
 const name='Nexperia '+order+' · '+(zener?'Zener diode':'High-speed switching diode');
 const bar=zener?'M 31 -15 H 24 V 15 H 17':'M 24 -15 V 15';
 const nc=roles.includes('NC')?' M 0 40 V 24 M -4 20 L 4 28 M -4 28 L 4 20':'';
 const family=zener?order.split('-')[0].replace(/\dV.*$/,'')+' Zener diodes':'Switching diodes';
 sourceParts[id]={
   source:'AdigunSimulator',revision:'af52164a13a38ccab4f69950ea689ddda0e143ca',
   discipline:'Electronics',category:'Diodes',family,manufacturer:'Nexperia',model:name,short:order,
   prefix:'D',modelId:'simulator-nexperia-diode',pins,roles,package:pack,
   terminals:pins.map((id,i)=>({id,label:roles[i],name:names[i]})),
   specifications:{Datasheet:simulatorNexperiaDiodes.datasheets[datasheetIndex]},
   labels:points.map(([x,y],i)=>[roles[i]+' ('+pins[i]+')',x*.8+(x===0?19:0),y-6]),
   previewBounds:'-72 -26 144 78',
   documentation:'Run identifies forward or reverse bias from a DC source wired directly across A and K. Current and reverse breakdown are outside this model.'
 };
 parts[id]=[name,order,'M -60 0 H -24 M -24 -15 L 24 0 L -24 15 Z M 24 0 H 60 '+bar+nc,points];
}
for(const entry of simulatorSmbj){
 const id='simulator:'+entry.id;
 const names=entry.bidirectional?['Terminal 1','Terminal 2']:['Cathode','Anode'];
 const pins=['1','2'],points=entry.bidirectional?[[-60,0],[60,0]]:[[60,0],[-60,0]];
 const shape=entry.bidirectional?'M -25 -14 L 0 0 L -25 14 Z M 25 -14 L 0 0 L 25 14 Z M -8 -14 H 0 V 14 H 8':
   'M -25 -14 L 25 0 L -25 14 Z M 33 -14 H 25 V 14 H 17';
 const name='Littelfuse '+entry.order+' · '+(entry.bidirectional?'Bidirectional':'Unidirectional')+' TVS diode';
 sourceParts[id]={
   source:'AdigunSimulator',revision:'af52164a13a38ccab4f69950ea689ddda0e143ca',
   discipline:'Electronics',category:'Protection',family:'Littelfuse SMBJ TVS diodes',
   manufacturer:'Littelfuse',model:name,short:entry.order,prefix:'D',modelId:'simulator-smbj',
   pins,terminals:pins.map((id,i)=>({id,label:names[i],name:names[i]})),package:entry.package,
   bidirectional:entry.bidirectional,standOffVoltage:entry.ratings.find(r=>r.name==='Reverse stand-off voltage').value,
   specifications:{...Object.fromEntries(entry.ratings.map(({name,value,unit})=>[name,{value,unit}])),Datasheet:entry.datasheet},
   labels:entry.bidirectional?[['1',-45,-8],['2',45,-8]]:[['A',-45,-8],['K',45,-8]],
   documentation:'Run compares a wired DC source with the catalog reverse stand-off rating. This readout does not solve surge clamping or diode current.'
 };
 parts[id]=[name,entry.order,'M -60 0 H -25 M 25 0 H 60 '+shape,points];
}
for(const entry of simulatorAdditionalBipolar){
 const id='simulator:'+entry.id,scale=1.35,cx=entry.width/2,cy=entry.height/2;
 const pins=entry.pins.map(([id])=>id);
 const native=entry.pins.map(([,,x,y])=>[(x-cx)*scale,(y-cy)*scale]);
 const points=native.map(([x,y])=>[(x<0?Math.floor(x/20):Math.ceil(x/20))*20,Math.round(y/20)*20]);
 const leads=points.map(([x,y],i)=>'M '+x+' '+y+' V '+native[i][1]+' H '+native[i][0]).join(' ');
 const collectors=entry.pins.flatMap(([,name],i)=>name.startsWith('Collector')?[i]:[]);
 const name='Nexperia '+entry.order+' · '+entry.type;
 const labels=entry.pins.map(([id,role],i)=>[role[0]+' ('+id+')',points[i][0],points[i][1]-6]);
 labels.push(...entry.marks.map(([text,x,y])=>[text,(x-cx)*scale,(y-cy)*scale,'start']));
 sourceParts[id]={
   source:'AdigunSimulator',revision:'af52164a13a38ccab4f69950ea689ddda0e143ca',
   discipline:'Electronics',category:'Transistors',
   family:entry.type.includes('resistor-equipped')?'Nexperia resistor-equipped transistors':'Nexperia BC84x / BC85x bipolar transistors',
   manufacturer:'Nexperia',model:name,short:entry.order,prefix:'Q',modelId:'simulator-nexperia-bipolar',
   pins,terminals:entry.pins.map(([id,name])=>({id,label:name,name})),package:entry.package,
   wiring:collectors.length>1?[collectors]:[],voltageLimit:entry.voltageLimit,
   specifications:{Datasheet:entry.datasheet},labels,
   nativeSchematicArt:{path:entry.paths,shapes:entry.dots,transform:'scale('+scale+') translate('+(-cx)+' '+(-cy)+')'},
   previewBounds:[-cx*scale-30,-cy*scale-22,entry.width*scale+60,entry.height*scale+44].join(' '),
   documentation:'Run reports a directly applied collector-emitter DC bias. Base current and collector current are outside this model.'
 };
 parts[id]=[name,entry.order,leads,points];
}
for(const entry of [...simulatorNexperiaBipolar,{
 id:'onsemi.2n3904bu',order:'2N3904BU',package:'TO-92-3',labels:['E','B','C'],
 terminalNames:['Emitter','Base','Collector'],manufacturer:'onsemi',polarity:'NPN',
 ratings:[{name:'Collector-emitter voltage magnitude limit',maximum:40,unit:'V'},
   {name:'Continuous collector current',maximum:0.2,unit:'A'}],
 datasheet:'https://www.onsemi.com/download/data-sheet/pdf/2n3904-d.pdf'
}]){
 const id='simulator:'+entry.id,names=entry.labels,pins=names.map((_,i)=>String(i+1));
 const tab=pins.length===4,polarity=entry.polarity??(/^BC(?:P5[56]|X56)/.test(entry.order)?'NPN':'PNP');
 const positions={B:[-60,0],C:[60,-40],E:[60,40]};
 const points=names.map((name,i)=>i===3?[60,-20]:positions[name]);
 const collectors=names.flatMap((name,i)=>name.startsWith('C')?[i]:[]);
 const manufacturer=entry.manufacturer??'Nexperia';
 const name=manufacturer+' '+entry.order+' · '+polarity+' bipolar transistor';
 const path='M -60 0 H -14 M -14 -25 V 25 M -14 -14 L 35 -40 H 60 M -14 14 L 35 40 H 60'+
   (tab?' M 43 -40 V -20 H 60':'')+
   (polarity==='NPN'?' M 22 23 L 35 40 L 15 36 Z':' M 5 24 L 25 25 L 17 38 Z');
 sourceParts[id]={
   source:'AdigunSimulator',revision:'af52164a13a38ccab4f69950ea689ddda0e143ca',
   discipline:'Electronics',category:'Transistors',family:entry.manufacturer?'onsemi general-purpose bipolar transistors':'Nexperia BCP / BCX bipolar transistors',
   manufacturer,model:name,short:entry.order,prefix:'Q',modelId:'simulator-nexperia-bipolar',
   pins,terminals:pins.map((id,i)=>({id,label:names[i],name:entry.terminalNames?.[i]??names[i]})),package:entry.package,
   wiring:tab?[collectors]:[],polarity,
   voltageLimit:entry.ratings.find(r=>r.name==='Collector-emitter voltage magnitude limit')?.maximum,
   specifications:{...Object.fromEntries(entry.ratings.flatMap(r=>[['minimum',r.minimum],['maximum',r.maximum]].filter(([,value])=>value!==undefined).map(([bound,value])=>[r.name+' · '+bound,{value,unit:r.unit}]))),Datasheet:entry.datasheet},
   labels:points.map(([x,y],i)=>[names[i]+' ('+pins[i]+')',x*.8,y-6]),
   previewBounds:'-73 -56 146 110',
   documentation:'Run compares a directly wired collector-emitter DC voltage against the published magnitude limit. It does not solve base drive or collector current.'
 };
 parts[id]=[name,entry.order,path,points];
}
for(const entry of [...simulatorNexperiaMosfet,{
 id:'nexperia.bss138bk',order:'BSS138BK',package:'SOT23-3 (TO-236AB)',
 ratings:[{name:'RDS(on) at VGS = 10 V, ID = 350 mA, Tj = 25 °C',maximum:1.6,unit:'Ω'}],
 limits:{'Drain-source voltage maximum':{value:60,unit:'V'},'Gate-source voltage range':'−20 to +20 V',
   'Continuous drain current at VGS = 10 V and ambient 25 °C':{value:0.36,unit:'A'}},
 datasheet:'https://assets.nexperia.com/documents/data-sheet/BSS138BK.pdf'
}]){
 const id='simulator:'+entry.id,dual=entry.package==='SOT363';
 const channels=dual?[[2,6,1],[5,3,4]]:[[1,3,2]];
 const pins=Array.from({length:channels.length*3},(_,i)=>String(i+1));
 const points=[],names=[],labels=[];
 const paths=channels.map((channel,i)=>{
   const y=dual?(i*120-60):0;
   channel.forEach((pin,j)=>{
     const x=j===0?-60:60,offset=j===0?0:j===1?-40:40;
     const name='GDS'[j]+(dual?String(i+1):'');
     points[pin-1]=[x,y+offset];names[pin-1]=name;
     labels.push([name+' ('+pin+')',j===0?-46:48,y+offset-5]);
   });
   return 'M -60 '+y+' H -23 M -23 '+(y-22)+' V '+(y+22)+
     ' M 60 '+(y-40)+' H 10 V '+(y-20)+' H -13 M 60 '+(y+40)+' H 10 V '+(y+20)+' H -13'+
     ' M -13 '+(y-27)+' V '+(y-13)+' M -13 '+(y-7)+' V '+(y+7)+' M -13 '+(y+13)+' V '+(y+27)+
     ' M -13 '+y+' H 10 V '+(y+20)+' M -10 '+y+' L -2 '+(y-5)+' V '+(y+5)+' Z'+
     ' M 38 '+(y-40)+' V '+(y-11)+' M 30 '+(y-11)+' H 46 M 38 '+(y-10)+' L 30 '+(y+9)+' H 46 Z M 38 '+(y+9)+' V '+(y+40);
 });
 const name='Nexperia '+entry.order+' · '+(dual?'Dual ':'')+'N-channel MOSFET';
 const references=entry.ratings.filter(r=>r.name.includes('25 °C')).map(r=>({
   volts:Number(r.name.match(/VGS = ([\d.]+) V/)[1]),maxOhms:r.maximum
 })).sort((a,b)=>a.volts-b.volts);
 sourceParts[id]={
   source:'AdigunSimulator',revision:'af52164a13a38ccab4f69950ea689ddda0e143ca',
   discipline:'Electronics',category:'Transistors',family:'Nexperia N-channel MOSFETs',
   manufacturer:'Nexperia',model:name,short:entry.order,prefix:'Q',modelId:'simulator-nexperia-mosfet',
   pins,terminals:pins.map((id,i)=>({id,label:names[i],name:names[i]})),package:entry.package,channels,references,
   specifications:{...entry.limits,...Object.fromEntries(entry.ratings.map(r=>[r.name+' · maximum',{value:r.maximum,unit:r.unit}])),Datasheet:entry.datasheet},
   labels,previewBounds:dual?'-75 -115 150 230':'-75 -55 150 110',
   documentation:'Run reads direct DC bias between gate and source independently for each channel and reports a catalog RDS(on) reference only at a matching published gate voltage. It does not solve drain current.'
 };
 parts[id]=[name,entry.order,paths.join(' '),points];
}
{
 const id='simulator:active.2n7000-d74z',name='onsemi 2N7000-D74Z · N-channel MOSFET';
 const pins=['1','2','3'],labels=['S','G','D'],points=[[60,40],[-60,0],[60,-40]];
 const path='M -60 0 H -23 M -23 -22 V 22 M 60 -40 H 10 V -20 H -13 M 60 40 H 10 V 20 H -13'+
   ' M -13 -27 V -13 M -13 -7 V 7 M -13 13 V 27 M -13 0 H 10 V 20 M -10 0 L -2 -5 V 5 Z'+
   ' M 38 -40 V -11 M 30 -11 H 46 M 38 -10 L 30 9 H 46 Z M 38 9 V 40';
 sourceParts[id]={
   source:'AdigunSimulator',revision:'35e9dee2a628e47568270b56251c8bd4d6b07563',
   discipline:'Electronics',category:'Transistors',family:'onsemi N-channel MOSFETs',
   manufacturer:'onsemi',model:name,short:'2N7000-D74Z',prefix:'Q',package:'TO-92',
   modelId:'simulator-onsemi-pwm-mosfet',pins,
   terminals:pins.map((id,i)=>({id,label:labels[i],name:['Source','Gate','Drain'][i]})),
   labels:[['1 S',48,34],['2 G',-46,-5],['3 D',48,-46]],
   fields:{thresholdVoltage:{type:'number',default:2,min:0.1,max:10,label:'Ideal gate threshold (V)'},
     dutyPercent:{type:'number',default:100,min:0,max:100,label:'Gate duty cycle (%)'}},
   previewBounds:'-75 -55 150 110',
   specifications:{'Maximum drain–source voltage':'60 V',Datasheet:'https://www.onsemi.com/pdf/datasheet/nds7002a-d.pdf'},
   documentation:'Ideal low-side fixture with a directly wired DC gate high reference and a DC load supply sharing source return. One series resistor sets peak current and gate duty sets average current. Body-diode current, switching losses and heating are outside this model.'
 };
 parts[id]=[name,'2N7000-D74Z',path,points];
}
// SchmalzTech Rev A pad-to-header map documented in the Simulator Vishay evidence.
{
 const id='simulator:schmalztech.st-0603-4',name='SchmalzTech ST-0603-4 · Four-site 0603 to DIP adapter';
 const terminals=[],points=[],wiring=[],circles=[],labels=[],traces=[];
 for(const [row,y] of [[1,-60],[2,-20],[3,20],[4,60]]){
   const sideLabel=row===1?'top site':'site '+row;
   for(const [side,direction] of [['L',-1],['R',1]]){
     const header=direction*120,pad=direction*60,index=terminals.length;
     terminals.push({id:'H'+side+row,label:'H'+side+row,name:sideLabel+' '+(side==='L'?'left':'right')+' through-hole'},
       {id:'P'+side+row,label:'P'+side+row,name:sideLabel+' '+(side==='L'?'left':'right')+' 0603 pad'});
     points.push([header,y],[pad,y]);
     wiring.push([index,index+1]);
     circles.push([header,y,5,'none']);
     traces.push('M '+header+' '+y+' H '+pad+' m -6 -5 h 12 v 10 h -12 z');
     labels.push(['H'+side+row,header,y-9],['P'+side+row,pad,y-9]);
   }
 }
 sourceParts[id]={
   source:'AdigunSimulator',revision:'af52164a13a38ccab4f69950ea689ddda0e143ca',
   discipline:'Electronics',category:'Connectors and interconnects',family:'SMD to DIP adapters',
   manufacturer:'SchmalzTech',model:name,short:'ST-0603-4',prefix:'X',modelId:'ideal-terminal-block',
   pins:terminals.map(p=>p.id),terminals,wiring,package:'Four 0603 sites with eight through-holes',
   circles,labels,previewBounds:'-145 -86 290 172',
   specifications:{'Through-hole pitch in each column':{value:2.54,unit:'mm'},
     Datasheet:'https://media.schmalztech.com/products/ST-0603-4/ST-0603-4%20Datasheet.pdf'},
   documentation:'Top view with the 0603 mark at lower left. H and P identify through-holes and pads in Studio. Each pad connects to its nearest through-hole. All eight paths remain independent until components or wires connect them.'
 };
 parts[id]=[name,'ST-0603-4','M -106 -77 H 106 V 77 H -106 Z '+traces.join(' '),points];
}
// STM32G031KxT LQFP32 pinout: ST DS12992 figure 7.
{
 const id='simulator:st.stm32g031k8t6',name='STMicroelectronics STM32G031K8T6 · Arm microcontroller';
 const names=['PB9','PC14-OSC32_IN','PC15-OSC32_OUT','VDD/VDDA','VSS/VSSA','PF2-NRST','PA0','PA1',
   'PA2','PA3','PA4','PA5','PA6','PA7','PB0','PB1','PB2','PA8','PA9','PC6','PA10','PA11 [PA9]','PA12 [PA10]','PA13',
   'PA14-BOOT0','PA15','PB3','PB4','PB5','PB6','PB7','PB8'];
 const pins=names.map((_,i)=>String(i+1));
 const points=pins.map((_,i)=>[i<16?-160:160,20*(i<16?i:31-i)-160]);
 const path='M -132 -176 H 132 V 156 H -132 Z M -126 -163 L -117 -172 '+
   points.map(([x,y])=>'M '+x+' '+y+' H '+Math.sign(x)*132).join(' ');
 sourceParts[id]={
   source:'AdigunSimulator',revision:'af52164a13a38ccab4f69950ea689ddda0e143ca',
   discipline:'Electronics',category:'Programmable controllers',family:'ST STM32G0',
   manufacturer:'STMicroelectronics',model:name,short:'STM32G031K8T6',prefix:'U',modelId:'simulator-stm32g031',
   pins,terminals:pins.map((id,i)=>({id,label:names[i],name:i===6?'PA0 · TIM2_CH1_ETR on AF2':names[i]})),
   package:'LQFP32',specifications:{'Operating supply':'1.7–3.6 V','Maximum timer clock':{value:64,unit:'MHz'},
     Datasheet:'https://www.st.com/resource/en/datasheet/stm32g031k8.pdf'},
   fields:{timerClockHz:{type:'number',default:64000000,min:1,max:64000000,label:'Ideal TIM2 clock (Hz)'},
     prescaler:{type:'number',default:63,min:0,max:65535,label:'TIM2 prescaler'},
     autoReload:{type:'number',default:999,min:0,max:4294967295,label:'TIM2 auto-reload'},
     compare:{type:'number',default:499,min:0,max:4294967295,label:'TIM2 channel 1 compare'}},
   labels:points.map(([x,y],i)=>[pins[i]+' '+names[i],x<0?-126:126,y+4,x<0?'start':'end']),
   previewBounds:'-177 -186 354 354',
   documentation:'Run checks supply and reset wiring and shows ideal PA0 TIM2 PWM frequency and duty from the configured registers. This model assumes AF2 and an up-counting timer. It does not execute firmware or drive a waveform.'
 };
 parts[id]=[name,'STM32G031K8T6',path,points];
}
{
 const id='simulator:active.stm32-timer-ideal',name='ST NUCLEO-G031K8 · TIM2 PWM board';
 const pins=['PA0','VCC','GND'];
 sourceParts[id]={
   source:'AdigunSimulator',revision:'35e9dee2a628e47568270b56251c8bd4d6b07563',
   discipline:'Electronics',category:'Programmable controllers',family:'ST STM32G0',
   manufacturer:'STMicroelectronics',model:name,short:'NUCLEO-G031K8',prefix:'U',modelId:'simulator-stm32-nucleo-pwm',
   pins,terminals:[{id:'PA0',label:'PA0',name:'CN4 pin 12 · PA0 / A0'},{id:'VCC',label:'VCC',name:'CN4 pin 14 · +3V3'},{id:'GND',label:'GND',name:'CN4 pin 2 · Ground'}],
   fields:{timerClockHz:{type:'number',default:64000000,min:1000000,max:64000000,label:'TIM2 clock (Hz)'},
     prescaler:{type:'number',default:63,min:0,max:65535,label:'TIM2 prescaler'},
     autoReload:{type:'number',default:999,min:1,max:65535,label:'TIM2 auto-reload'},
     compare:{type:'number',default:499,min:0,max:65535,label:'TIM2 compare'}},
   labels:[['STM32',0,-14],['Timer PWM',0,9],['ideal model',0,27],['VCC',-60,-48],['GND',-60,32],['PA0',61,-8]],
   previewBounds:'-92 -72 184 144',
   documentation:'The AdigunSimulator board model estimates TIM2 PWM and current in an ideal LED and series resistor load. Use a regulated 3.0–3.6 V supply. Firmware and GPIO limits are outside the model.'
 };
 // Original source symbol centered on the component, with terminal points aligned to the engineering grid.
 parts[id]=[name,'ClockHz 64000000; Prescaler 63; AutoReload 999; Compare 499',
   'M -47 -63 H 47 Q 50 -63 50 -60 V 60 Q 50 63 47 63 H -47 Q -50 63 -50 60 V -60 Q -50 -63 -47 -63 Z M -80 -40 H -50 M -80 40 H -50 M 50 0 H 80',
   [[80,0],[-80,-40],[-80,40]]];
}
// ATmega328P-PU pin map from the pinned AdigunSimulator ledger.
{
 const id='simulator:microchip.atmega328p-pu',name='Microchip ATmega328P-PU · AVR microcontroller';
 const names=["PC6/RESET","PD0/RXD","PD1/TXD","PD2/INT0","PD3/INT1/OC2B","PD4/T0/XCK","VCC","GND","PB6/XTAL1/TOSC1","PB7/XTAL2/TOSC2","PD5/T1/OC0B","PD6/AIN0/OC0A","PD7/AIN1","PB0/ICP1/CLKO","PB1/OC1A","PB2/SS/OC1B","PB3/MOSI/OC2A","PB4/MISO","PB5/SCK","AVCC","AREF","GND","PC0/ADC0","PC1/ADC1","PC2/ADC2","PC3/ADC3","PC4/ADC4/SDA","PC5/ADC5/SCL"];
 const pins=names.map((_,i)=>String(i+1));
 const points=pins.map((_,i)=>[i<14?-160:160,20*(i<14?i:27-i)-140]);
 const path='M -132 -157 H -14 Q 0 -137 14 -157 H 132 V 136 H -132 Z '+
   points.map(([x,y])=>'M '+x+' '+y+' H '+Math.sign(x)*132).join(' ');
 sourceParts[id]={
   source:'AdigunSimulator',revision:'af52164a13a38ccab4f69950ea689ddda0e143ca',
   discipline:'Electronics',category:'Programmable controllers',family:'Microchip AVR',
   manufacturer:'Microchip Technology',model:name,short:'ATmega328P-PU',prefix:'U',modelId:'simulator-atmega328p',
   pins,terminals:pins.map((id,i)=>({id,label:names[i].split('/')[0],name:names[i]})),package:'SPDIP-28',
   specifications:{'Operating supply':'2.7–5.5 V',Datasheet:"https://ww1.microchip.com/downloads/en/devicedoc/atmel-7810-automotive-microcontrollers-atmega328p_datasheet.pdf"},
   labels:points.map(([x,y],i)=>[pins[i]+' '+names[i].split('/')[0],x<0?-126:126,y+4,x<0?'start':'end']),
   previewBounds:'-176 -166 352 316',
   documentation:'Run checks that VCC and AVCC share the positive rail and both GND pins share the return. It indicates when PC6/RESET is held low. Firmware and GPIO execution are outside this model.'
 };
 parts[id]=[name,'ATmega328P-PU',path,points];
 const blink='simulator:active.atmega328p-blink',blinkName='Microchip ATmega328P-PU · D13 blink';
 sourceParts[blink]={...sourceParts[id],revision:'35e9dee2a628e47568270b56251c8bd4d6b07563',
   model:blinkName,short:'D13 blink',fields:{
     highMs:{type:'number',label:'High interval (ms)',default:500,min:0,max:60000},
     lowMs:{type:'number',label:'Low interval (ms)',default:500,min:0,max:60000},
     runtimeMs:{type:'number',label:'Trace duration (ms)',default:2000,min:0,max:60000}
   },documentation:'D13 (PB5, package pin 19) drives an ideal LED and series resistor. Run estimates LED current and generates the timed high/low trace without executing firmware.'};
 parts[blink]=[blinkName,'Program Blink; Pin D13; High 500 ms; Low 500 ms; Runtime 2000 ms',path,points];
 const dimmer='simulator:active.atmega328p-pwm-dimmer',dimmerName='Microchip ATmega328P-PU · ADC PWM dimmer';
 sourceParts[dimmer]={...sourceParts[blink],model:dimmerName,short:'PWM dimmer',
   fields:{frequencyHz:{type:'number',label:'PWM frequency (Hz)',default:490,min:1,max:100000}},
   documentation:'A0 (package pin 23) reads the trimmer as a 10-bit ADC. D9 (pin 15) drives the low-side MOSFET. Run estimates peak and average LED current using the source ideal PWM model.'};
 parts[dimmer]=[dimmerName,'Program PWM dimmer; ADC A0; PWM D9; Frequency 490',path,points];
 const uart='simulator:active.atmega328p-uart-tx',uartName='Microchip ATmega328P-PU · UART transmitter';
 sourceParts[uart]={...sourceParts[blink],model:uartName,short:'UART TX',
   fields:{byte:{type:'number',label:'Transmit byte (0–255)',default:165,min:0,max:255},
     baud:{type:'number',label:'Baud rate',default:9600,min:300,max:1000000}},
   documentation:'TXD (PD1, package pin 3) generates an ideal 8N1 frame with eight LSB-first data bits. Run reports the frame and idle LED current.'};
 parts[uart]=[uartName,'Byte 0xA5; Baud 9600',path,points];
 const receiver='simulator:active.atmega328p-uart-rx',receiverName='Microchip ATmega328P-PU · UART receiver';
 sourceParts[receiver]={...sourceParts[id],model:receiverName,short:'UART RX',
   documentation:'The source demonstration receives 8N1 frames on PD0/RXD (pin 2) and reports valid frames on PB0 (pin 14). Run decodes the configured external frame.'};
 parts[receiver]=[receiverName,'8N1 frame decoder',path,points];
 const ir='simulator:active.atmega328p-ir-decoder',irName='Microchip ATmega328P-PU · NEC-like IR decoder';
 sourceParts[ir]={...sourceParts[id],model:irName,short:'NEC IR decoder',
   fields:{tolerancePercent:{type:'number',label:'Source timing tolerance (%)',default:20,min:0,max:100}},
   documentation:'INT0 (PD2, pin 4) receives the demodulated signal and TXD (PD1, pin 3) is the serial output. MultiEditor checks supply and reset wiring. The AdigunSimulator decoding fixture is required to exercise NEC timing.'};
 parts[ir]=[irName,'Program Decode NEC-like; Input INT0; Output TX; Tolerance 20%',path,points];
 const spi='simulator:active.atmega328p-spi-display',spiName='Microchip ATmega328P-PU · SPI byte LED display';
 sourceParts[spi]={...sourceParts[id],model:spiName,short:'SPI byte display',
   documentation:'Mode 0 fixture wiring uses SCK (PB5), MOSI (PB3), and chip select (PB2/SS). PD0–PD7 carry LED bits 0–7. MultiEditor checks supply and reset wiring. The AdigunSimulator transfer fixture exercises the configured SPI byte.'};
 parts[spi]=[spiName,'Mode 0 byte LED display',path,points];
 const alu='simulator:active.atmega328p-alu4',aluName='Microchip ATmega328P-PU · Four-bit ALU';
 sourceParts[alu]={...sourceParts[blink],model:aluName,short:'Four-bit ALU',fields:{},
   documentation:'The source demonstration reads operands on PD0–PD7 and the subtract selector on PB0. PC0–PC4 carry the four result bits and carry or no-borrow flag. Run evaluates the combinational behavior.'};
 parts[alu]=[aluName,'ATmega328P-PU',path,points];
 const debounce='simulator:active.atmega328p-button-toggle',debounceName='Microchip ATmega328P-PU · Button debounce toggle';
 sourceParts[debounce]={...sourceParts[blink],model:debounceName,short:'Button toggle',
   fields:{stableSamples:{type:'number',label:'Stable samples',default:3,min:1,max:20}},
   documentation:'D2 (PD2, package pin 4) samples the button; D13 (PB5, pin 19) toggles after an accepted rising press. Run evaluates the digital sequence.'};
 parts[debounce]=[debounceName,'Program Button debounce; Input D2; Output D13; Mode Toggle; Stable 3',path,points];
 const temperature='simulator:active.atmega328p-temperature-monitor',temperatureName='Microchip ATmega328P-PU · LCD temperature monitor';
 sourceParts[temperature]={...sourceParts[blink],model:temperatureName,short:'LCD temperature monitor',fields:{},
   documentation:'The source demonstration samples an LM35DZ on A0 (PC0, package pin 23) and sends a one-decimal reading to the serial LCD on D8 (PB0, pin 14).'};
 parts[temperature]=[temperatureName,'Program Temperature monitor; ADC A0; Output D8; Format 0.0 C',path,points];
 const ranger='simulator:active.atmega328p-ultrasonic-ranger',rangerName='Microchip ATmega328P-PU · Ultrasonic ranger';
 sourceParts[ranger]={...sourceParts[blink],model:rangerName,short:'Ultrasonic ranger',fields:{},
   documentation:'The source model uses D9 for trigger, D8 for echo, and PC4/PC5 for the I²C display. Run converts the configured echo duration to distance.'};
 parts[ranger]=[rangerName,'Program Ultrasonic ranger; Trigger D9; Echo D8; Display I2C',path,points];
 const servo='simulator:active.atmega328p-servo-control',servoName='Microchip ATmega328P-PU · Servo controller';
 sourceParts[servo]={...sourceParts[blink],model:servoName,short:'Servo controller',fields:{},
   documentation:'The source demonstration reads the trimmer on A0 (package pin 23) and commands the servo on D9 (pin 15).'};
 parts[servo]=[servoName,'Program Servo control; ADC A0; Servo D9',path,points];
 const stepper='simulator:active.atmega328p-stepper-control',stepperName='Microchip ATmega328P-PU · Stepper controller';
 sourceParts[stepper]={...sourceParts[blink],model:stepperName,short:'Stepper controller',
   fields:{steps:{type:'number',label:'Step count',default:200,min:1,max:100000},
     direction:{type:'choice',label:'Direction',default:'CW',choices:{CW:'Clockwise',CCW:'Counterclockwise'}},
     stepRateHz:{type:'number',label:'Step rate (Hz)',default:200,min:1,max:10000}},
   documentation:'The source demonstration drives DIR, STEP and EN from D2–D4 and calculates ideal full-step travel through the A4988.'};
 parts[stepper]=[stepperName,'Program Stepper; Step D3; DirectionPin D2; Steps 200; Direction CW; StepRate 200',path,points];
}
{
 const id='simulator:active.pololu-1182-a4988',name='Pololu 1182 · A4988 stepper carrier';
 const pins=['EN','MS1','MS2','MS3','RST','SLP','STEP','DIR','VMOT','PGND','B2','B1','A1','A2','VCC','GND'];
 const points=pins.map((_,i)=>[i<8?-120:120,-80+(i%8)*20]);
 sourceParts[id]={source:'AdigunSimulator',revision:'35e9dee2a628e47568270b56251c8bd4d6b07563',
   discipline:'Electronics',category:'Motor drives',family:'Pololu stepper drivers',manufacturer:'Pololu',
   model:name,short:'A4988 carrier',prefix:'U',modelId:'ideal-terminal-block',pins,wiring:[],
   terminals:pins.map(id=>({id,label:id==='VCC'?'VDD':id})),
   fields:{currentLimitA:{type:'number',label:'Configured current limit (A)',default:.6,min:0,max:2}},
   labels:[['A4988',0,-2],...points.map(([x,y],i)=>[pins[i]==='VCC'?'VDD':pins[i],x*.66,y+4,x<0?'start':'end'])],
   specifications:{'Pinout':'https://www.pololu.com/product/1182'},previewBounds:'-134 -108 268 200',
   documentation:'The example checks power, enable, sleep, reset and full-step straps. The current-limit setting is editable metadata; coil current and heating are outside the motion model.'};
 parts[id]=[name,'Pololu 1182; Full step; CurrentLimit 0.6 A','M -92 -98 H 92 V 78 H -92 Z M -28 -29 H 28 V 27 H -28 Z M -69 -45 H -41 V -19 H -69 Z M 42 17 H 71 V 44 H 42 Z '+
   points.map(([x,y])=>'M '+x+' '+y+' H '+Math.sign(x)*92).join(' '),points];
}
{
 const id='simulator:output.pololu-1204-motor-port',name='Pololu 1204 · Bipolar stepper motor port';
 const pins=['A1','A2','B1','B2'],points=[[-60,-20],[-60,20],[60,-20],[60,20]];
 sourceParts[id]={source:'AdigunSimulator',revision:'35e9dee2a628e47568270b56251c8bd4d6b07563',
   discipline:'Electronics',category:'Motors and actuators',family:'Pololu bipolar stepper motors',manufacturer:'Pololu',
   model:name,short:'1204 Stepper',prefix:'J',modelId:'ideal-terminal-block',pins,wiring:[],
   terminals:pins.map(id=>({id,label:id})),
   fields:{stepsPerRevolution:{type:'number',label:'Steps per revolution',default:200,min:1},
     stepAngleDegrees:{type:'number',label:'Full-step angle (°)',default:1.8,min:.01}},
   labels:[['A1',-49,-29],['A2',-49,34],['B1',49,-29],['B2',49,34]],
   specifications:{'Motor reference':'https://www.pololu.com/product/1204'},previewBounds:'-74 -44 148 88',
   documentation:'A1/A2 and B1/B2 are the ends of the two motor windings. The stepper demo models angle and step sequence with no coil-current solver.'};
 parts[id]=[name,'StepsPerRevolution 200; StepAngle 1.8 deg',
   'M -60 -20 H -29 M -60 20 H -29 M 29 -20 H 60 M 29 20 H 60 M -29 -20 C -10 -20 -10 -10 -29 -10 C -10 -10 -10 0 -29 0 C -10 0 -10 10 -29 10 C -10 10 -10 20 -29 20 M 29 -20 C 10 -20 10 -10 29 -10 C 10 -10 10 0 29 0 C 10 0 10 10 29 10 C 10 10 10 20 29 20 M -7 -28 V 28 M 7 -28 V 28',points];
}
{
 const id='simulator:output.fs90c-servo-port',name='FEETECH FS90-C · Servo control port';
 const pins=['PWM','VCC','GND'],points=[[-80,-40],[-80,0],[-80,40]];
 sourceParts[id]={source:'AdigunSimulator',revision:'35e9dee2a628e47568270b56251c8bd4d6b07563',
   discipline:'Electronics',category:'Motors and actuators',family:'FEETECH hobby servos',manufacturer:'FEETECH',
   model:name,short:'FS90-C',prefix:'J',modelId:'ideal-terminal-block',pins,wiring:[],
   terminals:pins.map(id=>({id,label:id})),
   fields:{minPulseUs:{type:'number',label:'Minimum pulse (µs)',default:1000},
     maxPulseUs:{type:'number',label:'Maximum pulse (µs)',default:2000},
     minAngle:{type:'number',label:'Minimum modeled angle (°)',default:0},
     maxAngle:{type:'number',label:'Maximum modeled angle (°)',default:180},
     frequencyHz:{type:'number',label:'Frame frequency (Hz)',default:50}},
   labels:[['FS90-C',-13,-51],['PWM',-48,-46],['VCC',-48,-8],['GND',-48,32]],
   specifications:{'Manufacturer drawing':'https://www.pololu.com/file/0J1435/FS90-specs.pdf'},
   previewBounds:'-91 -68 170 142',
   documentation:'Uses the source example’s ideal pulse-to-angle calibration. Its angle endpoints are simulation settings and do not describe the physical servo’s travel.'};
 parts[id]=[name,'MinPulse 1000 us; MaxPulse 2000 us; MinAngle 0 deg; MaxAngle 180 deg; Frequency 50 Hz',
   'M -80 -40 H -61 M -80 0 H -61 M -80 40 H -61 M -61 -46 H 53 V 48 H -61 Z M -61 -18 H -74 V 19 H -61 M 53 -18 H 64 V 19 H 53 M -25 -30 H 42 V 30 H -25 Z M 8 -14 a14 14 0 1 0 28 0 a14 14 0 1 0 -28 0 M 22 -14 L 40 -32',points];
}
{
 const id='simulator:sensor.us100-echo-port',name='US-100 · Ultrasonic trigger and echo';
 const pins=['VCC','TRIG','ECHO','GND','GND2'],points=pins.map((_,i)=>[-40+i*20,60]);
 sourceParts[id]={source:'AdigunSimulator',revision:'35e9dee2a628e47568270b56251c8bd4d6b07563',
   discipline:'Electronics',category:'Sensors',family:'Ultrasonic range sensors',
   model:name,short:'US-100',prefix:'J',modelId:'ideal-terminal-block',pins,wiring:[[3,4]],
   terminals:pins.map(id=>({id,label:id==='GND2'?'GND':id})),
   fields:{echoUs:{type:'number',label:'Echo pulse (µs)',default:5882,min:1,max:25000},
     minimumMm:{type:'number',label:'Minimum distance (mm)',default:20,min:.01},
     maximumMm:{type:'number',label:'Maximum distance (mm)',default:4000,min:.01}},
   labels:[['US-100',0,24],...points.map(([x],i)=>[pins[i]==='GND2'?'GND':pins[i],x,76])],
   specifications:{'Pinout':'https://learn.adafruit.com/ultrasonic-sonar-distance-sensors/pinouts'},
   previewBounds:'-110 -65 220 145',
   documentation:'Trigger and echo mode with a configurable echo pulse. The two connector ground pins share a return.'};
 parts[id]=[name,'Echo 5882 us; Minimum 20 mm; Maximum 4000 mm',
   'M -98 -50 H 98 V 42 H -98 Z M -79 -12 a29 29 0 1 0 58 0 a29 29 0 1 0 -58 0 M 21 -12 a29 29 0 1 0 58 0 a29 29 0 1 0 -58 0 '+
   points.map(([x])=>'M '+x+' 42 V 60').join(' '),points];
}
{
 const id='simulator:output.ssd1306-oled-port',name='Adafruit 4440 · SSD1306 OLED port';
 const pins=['GND','VCC','SDA','SCL'],points=pins.map((_,i)=>[-20+i*20,60]);
 sourceParts[id]={source:'AdigunSimulator',revision:'35e9dee2a628e47568270b56251c8bd4d6b07563',
   discipline:'Electronics',category:'Displays',family:'Adafruit SSD1306 OLEDs',manufacturer:'Adafruit',
   model:name,short:'4440 OLED',prefix:'J',modelId:'ideal-terminal-block',pins,wiring:[],
   terminals:pins.map(id=>({id,label:id==='VCC'?'VIN':id})),
   fields:{address:{type:'string',label:'I²C address',default:'0x3C',maximumLength:4}},
   labels:[['SSD1306',0,-32],...points.map(([x],i)=>[pins[i]==='VCC'?'VIN':pins[i],x,76])],
   specifications:{'Display':'128 × 32 monochrome OLED','Product guide':'https://www.adafruit.com/product/4440'},
   previewBounds:'-105 -60 210 141',
   documentation:'The original off-board 4440 connection exposes VIN, GND, SDA and SCL. The ultrasonic example expects address 0x3C.'};
 parts[id]=[name,'Adafruit 4440 SSD1306; I2C 0x3C',
   'M -95 -49 H 95 V 43 H -95 Z M -76 -22 H 76 V 20 H -76 Z M -85 32 H -59 V 39 H -85 Z M 59 32 H 85 V 39 H 59 Z '+
   points.map(([x])=>'M '+x+' 43 V 60').join(' '),points];
 const picoPort='simulator:output.pico-ssd1306-oled-port';
 sourceParts[picoPort]={...sourceParts[id],documentation:'The original Pico example powers the off-board display through 3V3(OUT) and connects I²C on GP4 and GP5.'};
 parts[picoPort]=parts[id];
}
{
 const id='simulator:active.raspberry-pi-pico-voltmeter',name='Raspberry Pi Pico · ADC divider voltmeter';
 const labels=['GP0','GP1','GND','GP2','GP3','GP4','GP5','GND','GP6','GP7','GP8','GP9','GND','GP10','GP11','GP12','GP13','GND','GP14','GP15',
   'GP16','GP17','GND','GP18','GP19','GP20','GP21','GND','GP22','RUN','GP26 / ADC0','GP27 / ADC1','AGND','GP28 / ADC2','ADC_VREF','3V3(OUT)','3V3_EN','GND','VSYS','VBUS'];
 const pins=labels.map((_,i)=>String(i+1));
 const points=pins.map((_,i)=>[i<20?-160:160,20*(i<20?i:39-i)-180]);
 sourceParts[id]={source:'AdigunSimulator',revision:'35e9dee2a628e47568270b56251c8bd4d6b07563',
   discipline:'Electronics',category:'Programmable controllers',family:'Raspberry Pi RP2040',manufacturer:'Raspberry Pi',
   model:name,short:'Pico voltmeter',prefix:'U',modelId:'simulator-pico-voltmeter',pins,
   terminals:pins.map((id,i)=>({id,label:labels[i]})),
   labels:[['Pico',0,-110],['RP2040',0,35],...points.map(([x,y],i)=>[pins[i]+' '+labels[i],x<0?-119:119,y+4,x<0?'start':'end'])],
   specifications:{'Pin map':'https://pip-assets.raspberrypi.com/categories/814-rp2040/documents/RP-008279-DS-2-hardware-design-with-rp2040.pdf#page=26'},
   previewBounds:'-177 -216 354 452',
   documentation:'The source demonstration assumes USB power. GP26/ADC0 measures the divider, AGND is wired separately in the example, and GP4/GP5 connect the OLED.'};
 parts[id]=[name,'ADC 12 bit; Reference 3.3 V; Power USB; Divider gain 4',
   'M -125 -202 H 125 V 216 H -125 Z M -33 -202 V -169 H 33 V -202 M -34 -44 H 34 V 19 H -34 Z M -34 158 H 34 V 179 H -34 Z '+
   points.map(([x,y])=>'M '+x+' '+y+' H '+Math.sign(x)*125).join(' '),points];
}
{
 const id='simulator:active.seeed-xiao-esp32c3-telemetry',name='Seeed XIAO ESP32-C3 · Local UART telemetry';
 const labels=['D0','D1 / ADC','D2','D3','D4','D5','D6 / TX','D7 / RX','D8','D9','D10','3V3','GND','5V'];
 const pins=labels.map((_,i)=>String(i+1));
 const points=pins.map((_,i)=>[i<7?-120:120,20*(i<7?i:13-i)-60]);
 sourceParts[id]={source:'AdigunSimulator',revision:'35e9dee2a628e47568270b56251c8bd4d6b07563',
   discipline:'Electronics',category:'Programmable controllers',family:'Seeed XIAO',manufacturer:'Seeed Studio',
   model:name,short:'XIAO ESP32-C3',prefix:'U',modelId:'simulator-xiao-temperature-telemetry',pins,
   terminals:pins.map((id,i)=>({id,label:labels[i]})),
   fields:{device:{type:'string',label:'Device ID',default:'esp32-node-01',maximumLength:40},
     sequence:{type:'number',label:'Sequence number',default:1,min:0,max:2147483647}},
   labels:[['XIAO',0,-32],['ESP32-C3',0,34],...points.map(([x,y],i)=>[pins[i]+' '+labels[i],x<0?-86:86,y+4,x<0?'start':'end'])],
   specifications:{'Pin map':'https://wiki.seeedstudio.com/XIAO_ESP32C3_Getting_Started/'},
   previewBounds:'-137 -100 274 198',
   documentation:'The USB-powered source model quantizes the MCP9700A on D1 and formats a JSON sample for the local UART port on D6.'};
 parts[id]=[name,'Device esp32-node-01; Sequence 1; Transport offline-mock; Power USB-C',
   'M -92 -80 H 92 V 78 H -92 Z M -30 -80 V -52 H 30 V -80 M -28 -23 H 28 V 14 H -28 Z M -18 50 H 18 V 64 H -18 Z '+
   points.map(([x,y])=>'M '+x+' '+y+' H '+Math.sign(x)*92).join(' '),points];
}
{
 const id='simulator:output.uart-telemetry-port',name='Local 3.3 V UART telemetry port';
 const pins=['DATA','GND'];
 sourceParts[id]={source:'AdigunSimulator',revision:'35e9dee2a628e47568270b56251c8bd4d6b07563',
   discipline:'Electronics',category:'Connectors and interconnects',family:'Serial telemetry ports',
   model:name,short:'UART telemetry',prefix:'J',modelId:'ideal-terminal-block',pins,wiring:[],
   terminals:pins.map(id=>({id,label:id})),
   labels:[['DATA',-39,-11],['GND',39,-11],['9600 8N1',0,40]],
   specifications:{'Signal level':'3.3 V','Frame format':'9600 baud, 8N1'},previewBounds:'-73 -37 146 84',
   documentation:'The source port accepts the local transmitter output and common ground. Run reports the formatted payload in MultiEditor.'};
 parts[id]=[name,'3.3 V UART; 9600 8N1',
   'M -60 0 H -26 M 26 0 H 60 M -35 -25 H 35 V 23 H -35 Z M -26 -4 H -18 V 4 H -26 Z M 18 -4 H 26 V 4 H 18 Z',[[-60,0],[60,0]]];
}
{
 const id='simulator:output.parallax-serial-lcd-port',name='Parallax 27977 · Off-board serial LCD port';
 const pins=['GND','VCC','DATA'];
 sourceParts[id]={source:'AdigunSimulator',revision:'35e9dee2a628e47568270b56251c8bd4d6b07563',
   discipline:'Electronics',category:'Displays',family:'Parallax serial LCDs',manufacturer:'Parallax',
   model:name,short:'27977 serial LCD',prefix:'J',modelId:'ideal-terminal-block',pins,wiring:[],
   terminals:[{id:'GND',label:'GND'},{id:'VCC',label:'5 V'},{id:'DATA',label:'RX'}],
   fields:{baud:{type:'choice',label:'Receiver baud rate',default:'9600',choices:{2400:'2400',9600:'9600',19200:'19200'}}},
   labels:[['27977',22,-16],['16 × 2 LCD',22,9],['GND',-44,32],['5 V',-44,-8],['RX',-44,-48]],
   specifications:{'Connection':'3-pin 0.1-inch header',
     'Product guide':'https://www.parallax.com/products/parallax-2-x-16-serial-lcd-with-piezo-speaker-backlit'},
   previewBounds:'-91 -69 174 141',
   documentation:'The source schematic models the off-board LCD through its ground, 5 V and serial receive pins. The temperature monitor sends its reading at 9600 baud.'};
 parts[id]=[name,'Parallax 27977 off-board LCD; 9600 baud',
   'M -63 -58 H 68 V 58 H -63 Z M -80 -40 H -63 M -80 0 H -63 M -80 40 H -63 M -16 -35 H 59 V 27 H -16 Z M -11 36 H 53 M -11 43 H 53',
   [[-80,40],[-80,0],[-80,-40]]];
}
// Vishay TSOP38438 pin map and supply ratings from the Simulator ledger.
{
 const id='simulator:vishay.tsop38438',name='Vishay TSOP38438 · 38 kHz infrared receiver';
 const pins=['1','2','3'],names=['OUT','GND','VS'],points=[[60,0],[0,60],[0,-60]];
 const path='M -32 -32 H 30 V 32 H -32 Z M 30 0 H 60 M 0 32 V 60 M 0 -32 V -60'+
   ' M -64 -20 L -39 -5 M -48 -6 L -39 -5 L -43 -13 M -64 -2 L -39 13 M -48 12 L -39 13 L -43 5';
 sourceParts[id]={
   source:'AdigunSimulator',revision:'af52164a13a38ccab4f69950ea689ddda0e143ca',
   discipline:'Electronics',category:'RF, wireless, and communication parts',family:'Infrared receivers',
   manufacturer:'Vishay',model:name,short:'TSOP38438',prefix:'U',modelId:'simulator-vishay-ir',
   pins,terminals:pins.map((id,i)=>({id,label:names[i],name:names[i]})),package:'Minicast, leaded, 3 pins',
   fields:{carrierKhz:{type:'number',default:0,min:0,max:100,label:'Model incident carrier (kHz)'}},
   specifications:{'Operating supply':'2–5.5 V','Nominal carrier':{value:38,unit:'kHz'},
     Datasheet:'https://www.vishay.com/docs/82491/tsop382.pdf'},
   labels:[['1 OUT',47,-7],['2 GND',18,47],['3 VS',16,-42]],
   documentation:'Ideal readout assumes an incident 38 kHz burst drives the output low. Set carrier to 0 for idle. Optical sensitivity, tolerance, burst timing and AGC are outside this model.'
 };
 parts[id]=[name,'TSOP38438',path,points];
}
// TI LM555 source pin map and supply rating from the Simulator ledger.
{
 const id='simulator:ti.lm555p',name='Texas Instruments LM555 · 555 timer';
 const names=['GND','TRIG','OUT','RESET','CONT','THRES','DISCH','VCC'],pins=names.map((_,i)=>String(i+1));
 const points=[[0,60],[-80,-20],[80,0],[-80,-40],[-80,20],[-80,0],[80,20],[0,-60]];
 const path='M -48 -47 H 48 V 42 H -48 Z M 0 -60 V -47 M 0 42 V 60 '+
   points.filter(([x])=>x!==0).map(([x,y])=>'M '+x+' '+y+' H '+Math.sign(x)*48).join(' ');
 sourceParts[id]={
   source:'AdigunSimulator',revision:'af52164a13a38ccab4f69950ea689ddda0e143ca',
   discipline:'Electronics',category:'Active components',family:'Timer ICs',manufacturer:'Texas Instruments',
   model:name,short:'LM555',prefix:'U',modelId:'simulator-lm555',pins,package:'PDIP-8',
   terminals:pins.map((id,i)=>({id,label:names[i],name:names[i]})),
   specifications:{'Operating supply':'4.5–16 V',Datasheet:'https://www.ti.com/lit/ds/symlink/lm555.pdf'},
   labels:points.map(([x,y],i)=>[pins[i]+' '+names[i],x<0?-43:x>0?43:10,y+(x===0?-4:4),x>0?'end':'start']),
   previewBounds:'-92 -73 184 146',
   documentation:'Run calculates ideal astable frequency and duty cycle from two wired resistors and a timing capacitor. Run also estimates monostable pulse width. Continuous timer waveforms are outside this model.'
 };
 parts[id]=[name,'LM555',path,points];
 const native='simulator:active.ne555',nativeName='NE555 · 555 timer';
 sourceParts[native]={...sourceParts[id],revision:'35e9dee2a628e47568270b56251c8bd4d6b07563',
   model:nativeName,short:'NE555',manufacturer:undefined,package:undefined,specifications:undefined,
   documentation:'Ideal astable timing and monostable pulse-width estimates from wired timing parts. A pressed trigger represents one pulse event.'};
 parts[native]=[nativeName,'NE555-class',path,points];
}
{
 const type='simulator:active.ne556',name='NE556 · Dual timer';
 const names=['A DISCH','A THRES','A CONT','A RESET','A OUT','A TRIG','GND',
   'B TRIG','B OUT','B RESET','B CONT','B THRES','B DISCH','VCC'];
 const pins=names.map((_,index)=>String(index+1));
 const points=names.map((_,index)=>index===6?[0,100]:index===13?[0,-100]:
   [index<6?-120:120,-60+20*(index<6?index:index-7)]);
 const path='M -88 -80 H 88 V 80 H -88 Z M 0 -100 V -80 M 0 80 V 100 '+
   points.filter(([x])=>x!==0).map(([x,y])=>'M '+x+' '+y+' H '+Math.sign(x)*88).join(' ');
 sourceParts[type]={source:'AdigunSimulator',revision:'35e9dee2a628e47568270b56251c8bd4d6b07563',
   discipline:'Electronics',category:'Active components',family:'Timer ICs',model:name,short:'NE556',prefix:'U',
   modelId:'simulator-ne556',pins,terminals:pins.map((id,index)=>({id,label:names[index]})),
   labels:points.map(([x,y],index)=>[pins[index]+' '+names[index],x<0?-83:x>0?83:8,y+(x===0?-5:4),x>0?'end':'start']),
   previewBounds:'-132 -110 264 220',
   documentation:'Two independent ideal astable channels. Run reports each timing frequency and duty cycle from its wired resistors and timing capacitor.'};
 parts[type]=[name,'NE556-class',path,points];
}
{
 const type='simulator:active.opamp-ideal',name='Ideal op-amp',pins=['VCC','VEE','+','-','OUT'];
 sourceParts[type]={source:'AdigunSimulator',revision:'35e9dee2a628e47568270b56251c8bd4d6b07563',
   discipline:'Electronics',category:'Active components',family:'Operational amplifiers',model:name,short:'Op-amp',prefix:'U',
   modelId:'simulator-ideal-opamp',pins,terminals:pins.map(id=>({id,label:id,kind:['VCC','VEE'].includes(id)?'power':'signal'})),
   labels:[['VCC',5,-55,'start'],['VEE',5,66,'start']],previewBounds:'-92 -92 184 184',
   documentation:'Ideal DC and small-signal AC model with dual supplies and negative feedback. Reports DC output or AC amplitude and phase. Clipping and device bandwidth are outside the model.'};
 parts[type]=[name,'Ideal op-amp, dual supply',
   'M -80 -20 H -45 M -80 20 H -45 M -45 -44 L 53 0 L -45 44 Z M 53 0 H 80 M 0 -80 V -24 M 0 24 V 80 M -37 -20 H -23 M -30 -27 V -13 M -37 20 H -23',
   [[0,-80],[0,80],[-80,-20],[-80,20],[80,0]]];
}
{
 const type='simulator:active.comparator-dual-ideal',name='Ideal comparator',pins=['VCC','GND','IN+','IN-','OUT'];
 sourceParts[type]={source:'AdigunSimulator',revision:'35e9dee2a628e47568270b56251c8bd4d6b07563',
   discipline:'Electronics',category:'Active components',family:'Comparators',model:name,short:'Comparator',prefix:'U',
   modelId:'simulator-ideal-comparator',pins,terminals:pins.map(id=>({id,label:id,kind:['VCC','GND'].includes(id)?'power':'signal'})),
   labels:[['VCC',5,-55,'start'],['GND',5,66,'start']],previewBounds:'-92 -92 184 184',
   fields:{equality:{type:'choice',label:'At equal inputs',default:'high',choices:{low:'Low',high:'High'}}},
   documentation:'DC threshold comparator. Drives the positive supply rail when IN+ is at least IN−, and the return rail otherwise.'};
 parts[type]=[name,'Ideal comparator',
   'M -80 -20 H -45 M -80 20 H -45 M -45 -44 L 53 0 L -45 44 Z M 53 0 H 80 M 0 -80 V -24 M 0 24 V 80 M -37 -20 H -23 M -30 -27 V -13 M -37 20 H -23 M -12 7 H -4 V -7 H 8',
   [[0,-80],[0,80],[-80,-20],[-80,20],[80,0]]];
}
{
 const type='simulator:active.schmitt-trigger-ideal',name='Ideal Schmitt trigger';
 const comparator='simulator:active.comparator-dual-ideal';
 sourceParts[type]={...sourceParts[comparator],model:name,short:'Schmitt',modelId:'simulator-ideal-schmitt',
   fields:{initialOutput:{type:'choice',label:'Initial output',default:'low',choices:{low:'Low',high:'High'}}},
   documentation:'DC Schmitt trigger with external positive feedback. The initial output applies at Run. Adjust a DC source during Run to observe hysteresis.'};
 const [, ,path,points]=parts[comparator];
 parts[type]=[name,name,path.replace('M -12 7 H -4 V -7 H 8','M -12 10 H 2 L 10 -10 H -4 Z'),points];
}
for(const [code,logic,symbol] of [
 ['08','AND','M -49 -38 H 8 A38 38 0 0 1 8 38 H -49 Z'],
 ['32','OR','M -49 -38 Q 15 -38 46 0 Q 15 38 -49 38 Q -25 0 -49 -38 Z'],
 ['86','XOR','M -49 -38 Q 15 -38 46 0 Q 15 38 -49 38 Q -25 0 -49 -38 Z M -60 -38 Q -36 0 -60 38']
]){
 const order='SN74HC'+code+'N';
 const type='simulator:active.sn74hc'+code+'n-first-gate',name=order+' · Gate 1';
 const pins=['A','B','Y','2A','2B','GND','3A','3B','4A','4B','VCC'];
 const points=[[-100,-20],[-100,20],[100,0],[-100,-60],[-100,-40],[0,80],
   [-100,40],[-100,60],[100,-60],[100,-40],[0,-80]];
 const inputEdge=logic==='AND'?-49:logic==='OR'?-39:-50;
 const path=symbol+' M -100 -20 H '+inputEdge+' M -100 20 H '+inputEdge+' M 46 0 H 100 '+
   'M 0 -80 V -38 M 0 38 V 80 M -100 -60 H -74 M -100 -40 H -74 M -100 40 H -74 M -100 60 H -74 M 100 -60 H 74 M 100 -40 H 74';
 sourceParts[type]={source:'AdigunSimulator',revision:'35e9dee2a628e47568270b56251c8bd4d6b07563',
   discipline:'Electronics',category:'Active components',family:'Logic gates',model:name,short:'HC'+code+' gate 1',prefix:'U',
   modelId:code==='08'?'simulator-hc08-first-gate':'simulator-hc'+code+'-first-gate',dcGate:logic,pins,terminals:pins.map(id=>({id,label:id,kind:['VCC','GND'].includes(id)?'power':'signal'})),
   labels:points.map(([x,y],index)=>[pins[index],x<0?-70:x>0?70:6,y+(x===0?0:4),x>0?'end':'start']),
   previewBounds:'-112 -89 224 178',
   documentation:'Simulates the first '+logic+' gate. Tie unused inputs 2A through 4B to the supply return. Uses ideal logic and a 2–6 V supply.'};
 parts[type]=[name,order,path,points];
}
{
 const type='simulator:active.sn74hc02n-latch',name='SN74HC02N · NOR latch';
 const pins=['1Y','1A','1B','2Y','2A','2B','GND','3A','3B','4A','4B','VCC'];
 const points=[[120,-40],[-120,-60],[-120,-20],[120,40],[-120,20],[-120,60],[0,100],
   [-120,-100],[-120,100],[120,-100],[120,100],[0,-100]];
 const gate=y=>'M -70 '+(y-28)+' Q 4 '+(y-29)+' 49 '+y+' Q 4 '+(y+29)+' -70 '+(y+28)+
   ' Q -44 '+y+' -70 '+(y-28)+' Z M 61 '+y+' A6 6 0 1 0 49 '+y+' A6 6 0 1 0 61 '+y;
 const path=gate(-40)+' '+gate(40)+' M -120 -60 H -62 M -120 -20 H -62 M -120 20 H -62 M -120 60 H -62'+
   ' M 61 -40 H 120 M 61 40 H 120 M 0 -100 V -64 M 0 100 V 64 M -120 -100 H -94 M -120 100 H -94 M 120 -100 H 94 M 120 100 H 94';
 sourceParts[type]={source:'AdigunSimulator',revision:'35e9dee2a628e47568270b56251c8bd4d6b07563',
   discipline:'Electronics',category:'Active components',family:'Logic gates',model:name,short:'NOR latch',prefix:'U',
   modelId:'simulator-hc02-latch',pins,terminals:pins.map(id=>({id,label:id,kind:['VCC','GND'].includes(id)?'power':'signal'})),
   labels:points.map(([x,y],index)=>[pins[index],x<0?-91:x>0?91:7,y+4,x>0?'end':'start']),
   fields:{initialOutput:{type:'choice',label:'Initial Q',default:'low',choices:{low:'Low',high:'High'}}},
   previewBounds:'-134 -114 268 228',
   documentation:'Cross-coupled NOR latch. 1A is Set, 2A is Reset, and 2Y is Q. Simultaneous Set and Reset drives both outputs low. Releasing both together restores the last valid state in this ideal model.'};
 parts[type]=[name,'SN74HC02N',path,points];
}
{
 const type='simulator:active.sn74hc74n-register',name='SN74HC74N · D flip-flop';
 const pins=['CLR','D','CLK','PRE','Q','GND','2PRE','2CLK','2D','2CLR','VCC'];
 const points=[[-120,-60],[-120,-20],[-120,20],[-120,-40],[120,0],[0,100],
   [120,-60],[120,-20],[120,20],[120,60],[0,-100]];
 const path='M -83 -76 H 83 V 76 H -83 Z M 0 -100 V -76 M 0 76 V 100 '+
   points.filter(([x])=>x!==0).map(([x,y])=>'M '+x+' '+y+' H '+Math.sign(x)*83).join(' ')+
   ' M -83 13 L -71 20 L -83 27 M -83 -63 A3 3 0 1 1 -83 -57 A3 3 0 1 1 -83 -63 M -83 -43 A3 3 0 1 1 -83 -37 A3 3 0 1 1 -83 -43';
 sourceParts[type]={source:'AdigunSimulator',revision:'35e9dee2a628e47568270b56251c8bd4d6b07563',
   discipline:'Electronics',category:'Active components',family:'Logic gates',model:name,short:'D flip-flop',prefix:'U',
   modelId:'simulator-hc74-register',pins,terminals:pins.map(id=>({id,label:id,kind:['VCC','GND'].includes(id)?'power':'signal'})),
   labels:points.map(([x,y],index)=>[pins[index],x<0?-68:x>0?77:7,y+4,x>0?'end':'start']),
   fields:{initialOutput:{type:'choice',label:'Initial Q',default:'low',choices:{low:'Low',high:'High'}}},
   previewBounds:'-134 -114 268 228',
   documentation:'First flip-flop captures D on a rising clock edge. Preset and clear are active low. Tie unused preset and clear high and unused data and clock low.'};
 parts[type]=[name,'SN74HC74N',path,points];
}
{
 const type='simulator:active.cd4027be-toggle-clocked',name='CD4027BE · J-K flip-flop 1';
 const pins=['2CLK','2CLR','2K','2J','2PRE','GND','PRE','J','K','CLR','CLK','Q','VCC'];
 const points=[[120,-60],[120,-40],[120,-20],[120,0],[120,20],[0,100],[-120,-60],
   [-120,-20],[-120,0],[-120,60],[-120,20],[120,60],[0,-100]];
 const path='M -82 -76 H 82 V 76 H -82 Z M 0 -100 V -76 M 0 76 V 100 '+
   points.filter(([x])=>x!==0).map(([x,y])=>'M '+x+' '+y+' H '+Math.sign(x)*82).join(' ')+
   ' M -82 13 L -70 20 L -82 27';
 sourceParts[type]={source:'AdigunSimulator',revision:'35e9dee2a628e47568270b56251c8bd4d6b07563',
   discipline:'Electronics',category:'Active components',family:'Logic gates',model:name,short:'J-K flip-flop',prefix:'U',
   modelId:'simulator-cd4027-clocked',pins,terminals:pins.map(id=>({id,label:id,kind:['VCC','GND'].includes(id)?'power':'signal'})),
   labels:points.map(([x,y],index)=>[pins[index],x<0?-68:x>0?77:7,y+4,x>0?'end':'start']),
   fields:{initialOutput:{type:'choice',label:'Initial Q',default:'low',choices:{low:'Low',high:'High'}}},
   previewBounds:'-134 -114 268 228',
   documentation:'First J-K flip-flop. Captures on rising edges and toggles with J and K high. Preset and clear are active high. Tie the unused inputs low.'};
 parts[type]=[name,'CD4027BE',path,points];
}
{
 const type='simulator:active.atmega328p-debounce',name='ATmega328P-PU · Sampled debounce';
 const pins=['INPUT','CLK','RESET_N','MCU_RESET_N','VCC','AVCC','GND','AGND','Q'];
 const points=[[-120,-40],[-120,-20],[-120,20],[-120,40],[-20,-80],[20,-80],[-20,80],[20,80],[120,0]];
 sourceParts[type]={source:'AdigunSimulator',revision:'35e9dee2a628e47568270b56251c8bd4d6b07563',
   discipline:'Electronics',category:'Digital logic',family:'Microcontroller demonstrations',model:name,short:'Debounce',prefix:'U',
   modelId:'simulator-clocked-debounce',pins,terminals:pins.map(id=>({id,label:id})),
   labels:points.map(([x,y],index)=>[pins[index],x===-120?-75:x===120?77:x,y+(y===-80?25:y===80?-22:4),x===120?'end':Math.abs(y)===80?'middle':'start']),
   fields:{sampleCount:{type:'number',label:'Stable samples',min:2,max:20}},
   previewBounds:'-134 -94 268 188',
   documentation:'Models the source sampled debounce demonstration. Q changes after consecutive equal rising-edge samples. No firmware is executed.'};
 parts[type]=[name,'ATmega328P-PU; Stable samples 3','M -81 -62 H 81 V 62 H -81 Z M -120 -40 H -81 M -120 -20 H -81 M -120 20 H -81 M -120 40 H -81 M -81 -26 L -70 -20 L -81 -14 M -20 -80 V -62 M 20 -80 V -62 M -20 62 V 80 M 20 62 V 80 M 81 0 H 120',points];
}
{
 const type='simulator:active.atmega328p-traffic-demo',name='ATmega328P-PU · Traffic-light demo';
 const pins=['CLK','RESET_N','MCU_RESET_N','VCC','AVCC','GND','AGND','NS_R','NS_Y','NS_G','EW_R','EW_Y','EW_G'];
 const points=[[-120,-40],[-120,0],[-120,40],[-20,-100],[20,-100],[-20,100],[20,100],
   [120,-60],[120,-40],[120,-20],[120,20],[120,40],[120,60]];
 const path='M -82 -80 H 82 V 80 H -82 Z M -82 -47 L -70 -40 L -82 -33 '+
   points.map(([x,y])=>Math.abs(x)===120?'M '+x+' '+y+' H '+Math.sign(x)*82:
     'M '+x+' '+y+' V '+Math.sign(y)*80).join(' ');
 sourceParts[type]={source:'AdigunSimulator',revision:'35e9dee2a628e47568270b56251c8bd4d6b07563',
   discipline:'Electronics',category:'Digital logic',family:'Microcontroller demonstrations',model:name,short:'Traffic demo',prefix:'U',
   modelId:'simulator-traffic-demo',pins,terminals:pins.map(id=>({id,label:id})),
   labels:points.map(([x,y],index)=>[pins[index],x===-120?-68:x===120?77:x,y+(y===-100?33:y===100?-26:4),x===120?'end':Math.abs(y)===100?'middle':'start']),
   previewBounds:'-134 -114 268 228',
   documentation:'Simulates the source traffic-light demonstration one state per rising clock edge. Assert reset low to initialize the demonstration.'};
 parts[type]=[name,'ATmega328P-PU',path,points];
}
{
 const type='simulator:active.sn74hc74n-ring-pair',name='SN74HC74N · Dual D flip-flop';
 const pins=['D1','D2','CLK1','CLK2','PRE1','CLR1','PRE2','CLR2','Q1','Q2','VCC','GND'];
 const points=[[-120,-60],[-120,20],[-120,-40],[-120,40],[-120,-80],[-120,-20],[-120,0],[-120,60],[120,-40],[120,40],[0,-120],[0,100]];
 const path='M -80 -92 H 80 V -8 H -80 Z M -80 -6 H 80 V 80 H -80 Z M 0 -120 V -92 M 0 80 V 100 '+
   points.filter(([x])=>x!==0).map(([x,y])=>'M '+x+' '+y+' H '+Math.sign(x)*80).join(' ')+
   ' M -80 -47 L -70 -40 L -80 -33 M -80 33 L -70 40 L -80 47';
 sourceParts[type]={source:'AdigunSimulator',revision:'35e9dee2a628e47568270b56251c8bd4d6b07563',
   discipline:'Electronics',category:'Digital logic',family:'Logic gates',model:name,short:'Dual D flip-flop',prefix:'U',
   modelId:'simulator-hc74-ring',pins,terminals:pins.map(id=>({id,label:id})),
   labels:points.map(([x,y],index)=>[pins[index],x<0?-68:x>0?77:7,y+4,x>0?'end':'start']),
   previewBounds:'-134 -132 268 248',
   documentation:'Two rising-edge D flip-flops with active-low preset and clear. Wire the outputs to the next data inputs to build the Simulator ring circuit.'};
 parts[type]=[name,'SN74HC74N',path,points];
}
// Dual amplifier pin maps and supply ranges from the pinned AdigunSimulator ledger.
for(const [sourceId,manufacturer,order,pack,names,minimumVoltageV,maximumVoltageV,datasheet] of [
 ['st.lm358dt','STMicroelectronics','LM358DT','SO-8',['OUT1','IN1-','IN1+','VCC-','IN2+','IN2-','OUT2','VCC+'],3,30,
   'https://www.st.com/resource/en/datasheet/lm358.pdf'],
 ['microchip.mcp6002-i-p','Microchip Technology','MCP6002-I/P','PDIP-8',['OUTA','INA-','INA+','VSS','INB+','INB-','OUTB','VDD'],1.8,6,
   'https://ww1.microchip.com/downloads/aemDocuments/documents/MSLD/ProductDocuments/DataSheets/MCP6001-1R-1U-2-4-1-MHz-Low-Power-Op-Amp-DS20001733L.pdf']
]){
 const id='simulator:'+sourceId,pins=names.map((_,i)=>String(i+1));
 const points=[[80,-40],[-80,-20],[-80,-60],[0,100],[-80,20],[-80,60],[80,40],[0,-100]];
 const path='M -40 -70 L 35 -40 L -40 -10 Z M -40 10 L 35 40 L -40 70 Z M 35 -40 H 80 M 35 40 H 80'+
   ' M -80 -60 H -40 M -80 -20 H -40 M -80 20 H -40 M -80 60 H -40 M 0 -100 V -56 M 0 100 V 56'+
   ' M -36 -60 H -27 M -31 -64 V -56 M -36 -20 H -27 M -36 20 H -27 M -31 16 V 24 M -36 60 H -27';
 const name=manufacturer+' '+order+' · Dual operational amplifier';
 sourceParts[id]={
   source:'AdigunSimulator',revision:'af52164a13a38ccab4f69950ea689ddda0e143ca',
   discipline:'Electronics',category:'Active components',family:'Dual operational amplifiers',
   manufacturer,model:name,short:order,prefix:'U',modelId:'simulator-dual-opamp',pins,package:pack,
   terminals:pins.map((id,i)=>({id,label:names[i],name:names[i]})),
   profile:{minimumVoltageV,maximumVoltageV},specifications:{'Operating supply':minimumVoltageV+'–'+maximumVoltageV+' V',Datasheet:datasheet},
   labels:points.map(([x,y],i)=>[pins[i]+' '+names[i],x===0?12:x,y-7,x===0?'start':'middle']),
   previewBounds:'-106 -116 212 226',
   documentation:'Run compares the wired input voltages of each powered channel and reports the ideal open-loop output tendency. Amplification, feedback and load behavior are outside this model.'
 };
 parts[id]=[name,order,path,points];
}
// Nominal transfer and package data from the pinned AdigunSimulator parts ledger.
for(const [sourceId,manufacturer,order,pack,supplyLabel,minimumVoltageV,maximumVoltageV,offsetMv,datasheet] of [
 ['ti.lm35dz-nopb','Texas Instruments','LM35DZ/NOPB','TO-92 LP','+VS',4,30,0,'https://www.ti.com/lit/ds/symlink/lm35.pdf'],
 ['microchip.mcp9700a-e-to','Microchip','MCP9700A-E/TO','TO-92 TO','VDD',2.3,5.5,500,
   'https://ww1.microchip.com/downloads/aemDocuments/documents/MSLD/ProductDocuments/DataSheets/MCP970X-Family-Data-Sheet-DS20001942.pdf']
]){
 const id='simulator:'+sourceId,pins=['1','2','3'],names=[supplyLabel,'VOUT','GND'];
 const points=[[0,-60],[60,0],[0,60]],name=manufacturer+' '+order+' · Analog temperature sensor';
 sourceParts[id]={
   source:'AdigunSimulator',revision:'af52164a13a38ccab4f69950ea689ddda0e143ca',
   discipline:'Electronics',category:'Sensors and measurement transducers',family:'Analog temperature sensors',
   manufacturer,model:name,short:order,prefix:'U',modelId:'simulator-analog-temperature',pins,package:pack,
   terminals:pins.map((id,i)=>({id,label:names[i],name:names[i]})),
   profile:{minimumVoltageV,maximumVoltageV,offsetMv,gainMv:10},
   fields:{temperatureC:{type:'number',default:25,min:0,max:offsetMv===500?125:100,label:'Model temperature (°C)'}},
   specifications:{'Operating DC supply':minimumVoltageV+'–'+maximumVoltageV+' V',
     'Nominal gain':{value:10,unit:'mV/°C'},'Nominal output at 0 °C':{value:offsetMv,unit:'mV'},Datasheet:datasheet},
   labels:[[supplyLabel,20,-38],['VOUT',46,-7],['GND',20,48]],
   documentation:'Ideal single-supply transfer model for 0–100 °C. The voltage output can feed a compatible differential analog input. Loading, tolerance and response time are outside this model.'
 };
 const path='M -34 -27 H 32 V 27 H -34 Z M 0 -60 V -27 M 32 0 H 60 M 0 27 V 60 M -13 8 V -13 A 4 4 0 0 1 -5 -13 V 8 A 8 8 0 1 1 -13 8 Z M -9 -6 V 13';
 parts[id]=[name,order,path,points];
}
{
 const id='simulator:input.bourns-3296w-adc',name='Bourns 3296W-1-103LF · 10 kΩ trimmer';
 const pins=['1','2','3'],labels=['CCW','Wiper','CW'];
 sourceParts[id]={
   source:'AdigunSimulator',revision:'35e9dee2a628e47568270b56251c8bd4d6b07563',
   discipline:'Electronics',category:'Resistors',family:'Trimming potentiometers',
   manufacturer:'Bourns',model:name,short:'3296W',prefix:'RV',package:'3296W through-hole',
   modelId:'simulator-bourns-trimmer',pins,
   terminals:pins.map((id,i)=>({id,label:labels[i],name:labels[i]})),
   labels:[['1 CCW',-60,24,'middle'],['2 Wiper',0,-68,'middle'],['3 CW',60,24,'middle']],
   fields:{positionPercent:{type:'number',default:50,min:0,max:100,label:'Wiper position toward CW (%)'}},
   specifications:{'Nominal resistance':'10 kΩ','Nominal effective travel':'25 turns',Datasheet:'https://www.bourns.com/docs/product-datasheets/3296.pdf'},
   documentation:'DC models a linear 10 kΩ track with 1 Ω end-stop resistance. The inspector reports the loaded wiper voltage and a 10-bit ADC reading referenced to the end terminals.'
 };
 parts[id]=[name,'10kΩ','M -60 0 H -42 L -35 -12 -21 12 -7 -12 7 12 21 -12 35 12 42 0 H 60 M 0 -60 V -14 M -8 -23 L 0 -14 8 -23',[[-60,0],[0,-60],[60,0]]];
}
{
 const id='simulator:passive.bourns-4606x-bussed',name='Bourns 4606X-101 · Five-resistor bussed network';
 const pins=['1','2','3','4','5','6'],labels=['C','R0','R1','R2','R3','R4'];
 const points=pins.map((_,index)=>[-100+40*index,60]);
 const branches=points.slice(1).map(([x])=>'M '+x+' -28 v 10 l -6 4 12 6 -12 6 12 6 -12 6 12 6 -6 4 V 60');
 const path='M -117 -40 H 117 V 44 H -117 Z M -100 60 V -28 H 100 '+branches.join(' ');
 sourceParts[id]={
   source:'AdigunSimulator',revision:'35e9dee2a628e47568270b56251c8bd4d6b07563',
   discipline:'Electronics',category:'Resistors',family:'Bussed resistor networks',
   manufacturer:'Bourns',model:name,short:'4606X-101',prefix:'RN',package:'SIP-6',
   modelId:'simulator-bourns-bussed-resistors',pins,
   terminals:pins.map((id,i)=>({id,label:labels[i],name:i===0?'Common bus':'Resistor branch '+(i-1)})),
   labels:points.map(([x],i)=>[pins[i]+' '+labels[i],x,78,'middle']),
   fields:{resistanceOhm:{type:'number',default:1000,min:10,max:10000000,label:'Resistance per branch (Ω)'}},
   previewBounds:'-124 -48 248 132',
   specifications:{Topology:'Five equal resistors with pin 1 common',Datasheet:'https://www.bourns.com/data/global/pdfs/4600X.pdf'},
   documentation:'The resistance setting applies to all five branches. DC analysis reports branch currents from the common pin to each branch pin.'
 };
 parts[id]=[name,'4606X-101',path,points];
}
{
 const id='simulator:active.pic16f886-adc-bargraph',name='Microchip PIC16F886 · ADC bargraph controller';
 const labels=['MCLR','RA0 / AN0','RA1','RA2','RA3','RA4','RA5','VSS','RA7','RA6','RC0','RC1','RC2','RC3',
   'RC4','RC5','RC6','RC7','VSS','VDD','RB0','RB1','RB2','RB3','RB4','RB5','RB6','RB7'];
 const pins=labels.map((_,i)=>String(i+1));
 const points=pins.map((_,i)=>[i<14?-160:160,20*(i<14?i:27-i)-140]);
 sourceParts[id]={source:'AdigunSimulator',revision:'35e9dee2a628e47568270b56251c8bd4d6b07563',
   discipline:'Electronics',category:'Programmable controllers',family:'Microchip PIC16',manufacturer:'Microchip Technology',
   model:name,short:'PIC16F886',prefix:'U',modelId:'simulator-pic-adc-bargraph',pins,
   terminals:pins.map((id,i)=>({id,label:labels[i]})),
   labels:[['PIC16F886',0,-1],...points.map(([x,y],i)=>[pins[i]+' '+labels[i],x<0?-118:118,y+4,x<0?'start':'end'])],
   specifications:{'Pin map':'https://www.microchip.com/content/dam/mchp/documents/OTH/ProductDocuments/DataSheets/40001291H.pdf#page=3'},
   previewBounds:'-177 -168 354 317',
   documentation:'The source demonstration measures AN0 with a 10-bit ADC and sinks the ten matching display cathodes through PORTB and PORTC.'};
 parts[id]=[name,'Program ADC bargraph; ADC AN0; Resolution 10 bit; Channels 10',
   'M -125 -158 H -15 Q 0 -138 15 -158 H 125 V 138 H -125 Z '+points.map(([x,y])=>'M '+x+' '+y+' H '+Math.sign(x)*125).join(' '),points];
}
{
 const id='simulator:output.kingbright-dc10ewa',name='Kingbright DC10EWA · Ten-segment LED bargraph';
 const pins=Array.from({length:20},(_,i)=>String(i+1));
 const labels=pins.map((_,i)=>i<10?'A'+i:'K'+(19-i));
 const points=pins.map((_,i)=>[(i<10?i:19-i)*20-100,i<10?-60:60]);
 sourceParts[id]={source:'AdigunSimulator',revision:'35e9dee2a628e47568270b56251c8bd4d6b07563',
   discipline:'Electronics',category:'Displays',family:'Kingbright LED bargraphs',manufacturer:'Kingbright',
   model:name,short:'DC10EWA',prefix:'DS',modelId:'ideal-terminal-block',pins,wiring:[],
   terminals:pins.map((id,i)=>({id,label:labels[i]})),
   labels:points.map(([x,y],i)=>[pins[i],x,y+(y<0?-7:15)]),
   specifications:{'Pin diagram':'https://www.kingbrightusa.com/images/catalog/spec/DC10EWA.pdf'},
   previewBounds:'-126 -82 233 165',
   documentation:'Ten independent LEDs pair physical pins 1–10 with 20–11. The source PIC example lights the segments according to its ADC reading.'};
 parts[id]=[name,'Segments 10; Mode bar','M -113 -43 H 93 V 43 H -113 Z '+
   points.map(([x,y])=>'M '+x+' '+y+' V '+Math.sign(y)*43).join(' '),points];
}
{
 const id='simulator:active.tps3710-ideal',name='Texas Instruments TPS3710DDCR · Voltage detector';
 const pins=['1','2','3','4','5','6'],labels=['GND','VDD','GND','SENSE','GND','OUT'];
 const points=[[-100,-40],[-100,0],[-100,40],[100,40],[100,0],[100,-40]];
 sourceParts[id]={source:'AdigunSimulator',revision:'35e9dee2a628e47568270b56251c8bd4d6b07563',
   discipline:'Electronics',category:'Power management',family:'TI voltage detectors',manufacturer:'Texas Instruments',
   model:name,short:'TPS3710DDCR',prefix:'U',modelId:'simulator-tps3710-monitor',package:'DDC0006A SOT-23-6',
   pins,terminals:pins.map((id,i)=>({id,label:labels[i]})),
   labels:[['TPS3710',0,-7],...points.map(([x,y],i)=>[pins[i]+' '+labels[i],x<0?-66:66,y+4,x<0?'start':'end'])],
   specifications:{'Nominal sense threshold':'0.4 V','Operating supply':'1.8–18 V','Output':'Open drain',
     'Pin and package drawing':'https://www.ti.com/lit/ds/symlink/tps3710.pdf'},
   previewBounds:'-115 -70 230 140',
   documentation:'The source model calculates the divider threshold and ideal open-drain LED alarm. The nominal estimate excludes hysteresis and output-current limits.'};
 parts[id]=[name,'TPS3710DDCR; Vref 0.4 V',
   'M -71 -59 H 71 V 59 H -71 Z M -65 -49 a5 5 0 1 0 10 0 a5 5 0 1 0 -10 0 '+
   points.map(([x,y])=>'M '+x+' '+y+' H '+Math.sign(x)*71).join(' '),points];
}
for(const [sourceId,order,type,pack,datasheet,names,revision='af52164a13a38ccab4f69950ea689ddda0e143ca',supplyRange] of simulatorTiHc){
 const id='simulator:'+sourceId,half=names.length/2,top=-Math.floor(half/2)*20,bottom=top+(half-1)*20;
 const points=names.map((_,i)=>[i<half?-100:100,top+20*(i<half?i:names.length-1-i)]);
 const pins=names.map((_,i)=>String(i+1));
 const path='M -72 '+(top-16)+' H -10 Q 0 '+(top-2)+' 10 '+(top-16)+' H 72 V '+(bottom+16)+' H -72 Z '+
   points.map(([x,y])=>'M '+x+' '+y+' H '+Math.sign(x)*72).join(' ');
 const name='Texas Instruments '+order+' · '+type;
 const op=order.match(/^(?:SN74HC|CD)(\d+)(?:N|BE)$/)[1];
 const flipFlop=op==='74'||op==='4027';
 const fields=flipFlop?Object.fromEntries([1,2].flatMap(i=>[
   ['q'+i,{type:'choice',default:'false',choices:{false:'Low',true:'High'},label:'Channel '+i+' previous Q'}],
   ['clock'+i,{type:'choice',default:'false',choices:{false:'Low',true:'High'},label:'Channel '+i+' previous clock'}]
 ])):op==='161'||op==='4026'?{
   count:{type:'number',default:0,min:0,max:op==='4026'?9:15,integer:true,label:'Previous count'},
   clock:{type:'choice',default:'false',choices:{false:'Low',true:'High'},label:op==='4026'?'Previous clock after inhibit':'Previous clock'}
 }:undefined;
 sourceParts[id]={
   source:'AdigunSimulator',revision,
   discipline:'Electronics',category:'Digital logic',
   family:({'4026':'CMOS display drivers','4027':'CMOS flip-flops','4532':'CMOS encoders'})[op]??'TI SN74HC logic',
   manufacturer:'Texas Instruments',model:name,short:order,prefix:'U',modelId:'simulator-ti-hc',
   pins,terminals:pins.map((id,i)=>({id,label:names[i],name:names[i]})),package:pack,op,
   fields:['161','4026'].includes(op)?{...fields,clocked:{type:'choice',default:'false',choices:{false:'Single evaluation',true:'Track clock during Run'},label:'Counter mode'}}:fields,supplyRange,
   specifications:{Datasheet:datasheet,...(supplyRange&&{'Operating supply':supplyRange.join('–')+' V'})},labels:points.map(([x,y],i)=>[pins[i]+' '+names[i],x<0?-66:66,y+4,x<0?'start':'end']),
   previewBounds:[-116,top-24,232,bottom-top+48].join(' '),
   documentation:'Ideal logic uses direct DC rail levels for inputs. Intermediate voltages, timing, loading and Schmitt hysteresis are outside this model.'+
     (flipFlop?' Editable previous clock and Q set the starting state for one evaluation step.':
       op==='161'||op==='4026'?' Set the previous clock level and count to evaluate one transition.':'')
 };
 parts[id]=[name,order,path,points];
}
{
 const id='simulator:active.cd4555be-decoder',name='Texas Instruments CD4555BE · Dual 1-of-4 decoder';
 const names=['1E_N','1A','1B','1Y0','1Y1','1Y2','1Y3','GND','2Y3','2Y2','2Y1','2Y0','2B','2A','2E_N','VCC'];
 const pins=names.map((_,i)=>String(i+1));
 const points=names.map((_,i)=>[i<8?-100:100,-80+20*(i<8?i:15-i)]);
 const shape='M -72 -96 H -10 Q 0 -82 10 -96 H 72 V 76 H -72 Z '+
   points.map(([x,y])=>'M '+x+' '+y+' H '+Math.sign(x)*72).join(' ');
 sourceParts[id]={
   source:'AdigunSimulator',revision:'35e9dee2a628e47568270b56251c8bd4d6b07563',
   discipline:'Electronics',category:'Digital logic',family:'CMOS decoders',
   manufacturer:'Texas Instruments',model:name,short:'CD4555BE',prefix:'U',package:'PDIP-16',
   modelId:'simulator-ti-hc',op:'4555',supplyRange:[3,18],pins,
   terminals:pins.map((id,i)=>({id,label:names[i],name:names[i]})),
   labels:points.map(([x,y],i)=>[pins[i]+' '+names[i],x<0?-66:66,y+4,x<0?'start':'end']),
   previewBounds:'-116 -104 232 188',
   specifications:{'Operating supply':'3–18 V','Enable polarity':'Active low',Datasheet:'https://www.ti.com/lit/ds/symlink/cd4555b.pdf'},
   documentation:'Each enabled channel drives the addressed output high. A disabled channel drives all four outputs low. The ideal model accepts direct rail levels and compatible logic outputs.'
 };
 parts[id]=[name,'CD4555BE',shape,points];
}
for(const entry of simulatorStTriac){
 const id='simulator:'+entry.id,pins=['1','2','3'],names=['A1','A2','G'];
 const points=[[0,60],[0,-60],[-60,40]];
 const shape='M 0 60 V 15 M 0 -60 V -15 M -60 40 H -32 L -18 7 M -25 -15 H 25 M -25 15 H 25 M -23 -15 H 0 L -11 15 Z M 0 15 H 23 L 12 -15 Z';
 const name='ST '+entry.order+' · Triac';
 sourceParts[id]={
   source:'AdigunSimulator',revision:'af52164a13a38ccab4f69950ea689ddda0e143ca',
   discipline:'Electronics',category:entry.category,family:'ST 16 A triacs · '+entry.package,
   manufacturer:'STMicroelectronics',model:name,short:entry.order,prefix:'Q',modelId:'simulator-st-triac',
   pins,terminals:pins.map((id,i)=>({id,label:names[i],name:names[i]})),package:entry.package,
   triggerCurrent:entry.ratings.find(r=>r.name.startsWith('Maximum gate trigger current in quadrants I')).value,
   fields:{gateDrop:{type:'number',default:1,min:0,max:5,label:'Assumed gate drop (V)'}},
   specifications:{...Object.fromEntries(entry.ratings.map(({name,value,unit})=>[name,{value,unit}])),Datasheet:entry.datasheet},
   labels:[['1 A1',19,47],['2 A2',19,-42],['3 G',-48,32]],previewBounds:'-70 -70 115 140',
   documentation:'Run estimates gate current for a DC source and a single series resistor wired between G and A1. The estimate compares with the catalog trigger limit for quadrants I–III. Main-terminal conduction, actual quadrant, latching and AC commutation are outside this model.'
 };
 parts[id]=[name,entry.order,shape,points];
}
for(const entry of simulatorStLm317){
 const id='simulator:'+entry.id,names=entry.labels,pins=names.map((_,i)=>String(i+1));
 const so8=entry.package==='SO-8',to92=entry.package==='TO-92',hasTab=names.includes('Tab');
 const points=so8?names.map((_,i)=>[i<4?-80:80,(i<4?i:7-i)*20-40]):
   to92?[[80,20],[-80,0],[80,0]]:[[0,60],[80,0],[-80,0],...(hasTab?[[20,-60]]:[])];
 const top=so8?-53:-24,bottom=so8?33:34;
 const body='M -48 '+top+' H 48 V '+bottom+' H -48 Z';
 const leads=points.map(([x,y])=>x===0?'M 0 '+y+' V '+bottom:x===20?'M 20 '+y+' V 0 H 48':
   'M '+x+' '+y+' H '+Math.sign(x)*48).join(' ');
 const outputPins=names.flatMap((label,i)=>label==='OUT'||label==='Tab'?[i]:[]);
 const wiring=outputPins.length>1?[outputPins]:[];
 const name='ST '+entry.order+' · Adjustable positive voltage regulator';
 sourceParts[id]={
   source:'AdigunSimulator',revision:'af52164a13a38ccab4f69950ea689ddda0e143ca',
   discipline:'Electronics',category:'Power-management ICs',family:'ST LM217 / LM317 adjustable regulators',
   manufacturer:'STMicroelectronics',model:name,short:entry.order,prefix:'U',modelId:'simulator-st-lm317',
   pins,terminals:pins.map((id,i)=>({id,label:names[i],name:names[i]})),wiring,package:entry.package,
   fields:{headroom:{type:'number',default:3,min:0,max:10,label:'Model input headroom (V)'}},
   specifications:{Datasheet:entry.datasheet},
   labels:points.map(([x,y],i)=>[pins[i]+' '+names[i],x===0?16:x===20?36:x*.73,y-6]),
   previewBounds:'-92 -72 184 144',
   documentation:'Ideal DC regulation uses a 1.25 V reference and two wired resistors from OUT through ADJ to supply return. It omits adjust-pin current, thermal effects and load limits.'
 };
 parts[id]=[name,entry.order,body+' '+leads,points];
}
for(const entry of [...simulatorStL78,{
 id:'ti.lm7805ct-nopb',order:'LM7805CT/NOPB',package:'TO-220-3',voltage:5,manufacturer:'Texas Instruments',
 names:['INPUT','GND','OUTPUT'],minimumInputVoltage:7.5,maximumInputVoltage:20,
 datasheet:'https://www.ti.com/lit/ds/symlink/lm7800.pdf'
}]){
 const id='simulator:'+entry.id;
 const name=(entry.manufacturer??'ST')+' '+entry.order+' · Fixed positive voltage regulator';
 const pins=['1','2','3'],names=entry.names??['IN','GND','OUT'];
 const points=[[-80,0],[0,60],[80,0]];
 const path='M -46 -20 H 46 V 30 H -46 Z M -80 0 H -46 M 46 0 H 80 M 0 30 V 60';
 sourceParts[id]={
   source:'AdigunSimulator',revision:'af52164a13a38ccab4f69950ea689ddda0e143ca',
   discipline:'Electronics',category:'Power-management ICs',family:entry.manufacturer?'TI LM7800 positive regulators':'ST L78 positive regulators',
   manufacturer:entry.manufacturer??'STMicroelectronics',model:name,short:entry.order,prefix:'U',modelId:'simulator-st-l78',
   pins,terminals:pins.map((id,i)=>({id,label:names[i],name:names[i]})),
   package:entry.package,outputVoltage:entry.voltage,minimumInputVoltage:entry.minimumInputVoltage,maximumInputVoltage:entry.maximumInputVoltage,
   fields:{headroom:{type:'number',default:entry.minimumInputVoltage===undefined?3:entry.minimumInputVoltage-entry.voltage,min:0,max:10,label:'Model input headroom (V)'}},
   specifications:{'Nominal output voltage':{value:entry.voltage,unit:'V'},
     ...(entry.minimumInputVoltage===undefined?{}:{'Recommended input for 5 V output':'7.5–20 V','Maximum input voltage':{value:35,unit:'V'},'Maximum output current':{value:1.5,unit:'A'},'Operating temperature':'0–125 °C'}),
     Datasheet:entry.datasheet??'https://www.st.com/resource/en/datasheet/l78.pdf'},
   labels:[['1 IN',-63,-6],['2 GND',16,45],['3 OUT',63,-6]],
   previewBounds:'-90 -30 180 100',
   documentation:'Ideal DC model produces the fixed nominal output when input exceeds it by the configured headroom. It omits current limits, thermal effects and transient response.'
 };
 parts[id]=[name,entry.order,path,points];
}
for(const entry of simulatorEeprom){
 const {order,capacity,footprint}=entry,id='simulator:'+footprint.partId;
 const strapped=capacity!==256;
 const names=[...(strapped?['A0','A1','A2']:['NC','NC','NC']),'VSS','SDA','SCL','WP','VCC'];
 const points=names.map((_,i)=>[i<4?-80:80,((i<4?i:7-i)-2)*20]);
 const pins=names.map((_,i)=>String(i+1));
 const path='M -48 -54 H -12 Q 0 -37 12 -54 H 48 V 39 H -48 Z '+points.map(([x,y])=>
   'M '+x+' '+y+' H '+Math.sign(x)*48).join(' ');
 const name='Microchip '+order+' · I²C EEPROM';
 sourceParts[id]={
   source:'AdigunSimulator',revision:'af52164a13a38ccab4f69950ea689ddda0e143ca',discipline:'Electronics',
   category:'Memory ICs',family:'Microchip serial EEPROM',manufacturer:'Microchip Technology',model:name,short:order,prefix:'U',
   modelId:'simulator-i2c-eeprom',pins,terminals:pins.map((id,i)=>({id,label:names[i],name:names[i]})),
   capacityBytes:capacity,package:footprint.package,
   fields:{wordAddress:{type:'number',default:16,min:0,max:capacity-1,label:'Word address'},
     initialByte:{type:'number',default:0,min:0,max:255,label:'Initial byte'},
     writeByte:{type:'number',default:90,min:0,max:255,label:'Write byte'}},
   specifications:{Capacity:{value:capacity,unit:'bytes'},'Word address bytes':strapped?2:1,
     Footprint:footprint.source.url},
   labels:points.map(([x,y],i)=>[pins[i]+' '+names[i],x*.79,y-6]),previewBounds:'-103 -63 206 112',
   documentation:'Run performs an ideal one-byte write and immediate readback with a powered EEPROM and wired I²C pull-ups. Each run starts from Initial byte.'
 };
 parts[id]=[name,order,path,points];
}
{
 const id='simulator:active.tc74a0-3v3vat',name='Microchip TC74A0-3.3VAT · Digital temperature sensor';
 const pins=['1','2','3','4','5'],labels=['NC','SDA','GND','SCLK','VDD'];
 const points=[[-80,-40],[80,-20],[0,60],[80,20],[0,-60]];
 const path='M -46 -40 H 46 V 40 H -46 Z M -80 -40 H -46 M 46 -20 H 80 M 46 20 H 80 M 0 40 V 60 M 0 -60 V -40'+
   ' M -20 11 V -15 A 4 4 0 0 1 -12 -15 V 11 A 8 8 0 1 1 -20 11 Z M -16 -2 V 18';
 sourceParts[id]={
   source:'AdigunSimulator',revision:'35e9dee2a628e47568270b56251c8bd4d6b07563',
   discipline:'Electronics',category:'Sensors and measurement transducers',family:'Digital temperature sensors',
   manufacturer:'Microchip Technology',model:name,short:'TC74A0',prefix:'U',package:'TO-220-5',
   modelId:'simulator-tc74',pins,terminals:pins.map((id,i)=>({id,label:labels[i],name:labels[i]})),
   labels:[['1 NC',-68,-46],['2 SDA',64,-26],['3 GND',23,46],['4 SCLK',66,14],['5 VDD',22,-47]],
   previewBounds:'-99 -69 198 139',
   fields:{temperatureC:{type:'number',default:42,min:-40,max:125,integer:true,label:'Model temperature (°C)'},
     register:{type:'choice',default:'0',choices:{0:'0x00 Temperature',1:'0x01 Configuration'},label:'Register to read'}},
   specifications:{'7-bit address':'0x48','Nominal supply':'3.3 V','Operating supply':'2.7–5.5 V',
     Datasheet:'https://ww1.microchip.com/downloads/en/DeviceDoc/21462D.pdf'},
   documentation:'Run reads one register using an ideal bus controller once a conversion is ready. Wire SDA and SCLK to separate pull-up resistors, leave pin 1 open, and power VDD and GND.'
 };
 parts[id]=[name,'TC74A0',path,points];
}
{
 const id='simulator:active.ti-lm2577-adjustable',name='Texas Instruments LM2577T-ADJ/NOPB · Boost regulator';
 const pins=['1','2','3','4','5'],labels=['COMP','FB','GND','SW','VIN'];
 const points=[[-100,20],[100,20],[0,60],[100,-20],[-100,-20]];
 const path='M -57 -40 H 57 V 40 H -57 Z M -100 20 H -57 M 57 20 H 100 M 0 40 V 60 M 57 -20 H 100 M -100 -20 H -57'+
   ' M -32 0 H -18 L -18 -12 H 0 V 12 H 18 V 0 H 32';
 sourceParts[id]={
   source:'AdigunSimulator',revision:'35e9dee2a628e47568270b56251c8bd4d6b07563',
   discipline:'Electronics',category:'Power supplies and conversion',family:'Boost regulators',
   manufacturer:'Texas Instruments',model:name,short:'LM2577-ADJ',prefix:'U',package:'TO-220-5',
   modelId:'simulator-lm2577-boost',pins,terminals:pins.map((id,i)=>({id,label:labels[i],name:labels[i]})),
   labels:[['1 COMP',-76,14],['2 FB',78,14],['3 GND',24,50],['4 SW',78,-26],['5 VIN',-78,-26]],
   previewBounds:'-109 -49 218 119',
   specifications:{'Input range':'3.5–40 V','Feedback reference':'1.23 V','Nominal switching frequency':'52 kHz',
     'Model peak switch limit':'3 A',Datasheet:'https://www.ti.com/lit/ds/symlink/lm2577.pdf'},
   documentation:'Run estimates steady-state output and ripple for a wired continuous-conduction boost stage with the TI reference compensation network. The model omits switching transients, control-loop stability and thermal behavior.'
 };
 parts[id]=[name,'LM2577-ADJ',path,points];
}
for(const [sourceId,voltage,resistance] of [
 ['relay.omron-g5v1-dc5',5,167],['relay.omron-g5v1-dc12-coil',12,960]
]){
 const id='simulator:'+sourceId,order='G5V-1 DC'+voltage,name='Omron '+order+' · SPDT signal relay';
 const pins=['2','9','5','6','1','10'];
 const labels=['Coil 1','Coil 2','COM','COM','NC','NO'];
 const points=[[-80,-20],[-80,20],[20,-60],[60,-60],[0,60],[60,60]];
 const path='M -80 -20 H -51 M -80 20 H -51 M -51 -27 H -24 V 27 H -51 Z M -47 1 L -28 -9'+
   ' M 20 -60 V -28 H 60 V -60 M 20 -28 V -5 M 0 60 V 20 M 60 60 V 20 M -18 0 H -8 M -4 0 H 6';
 sourceParts[id]={
   source:'AdigunSimulator',revision:'35e9dee2a628e47568270b56251c8bd4d6b07563',
   discipline:'Electronics',category:'Relays and contactors',family:'Omron G5V-1 signal relays',
   manufacturer:'Omron',model:name,short:order,prefix:'K',package:'G5V-1 through-hole',
   modelId:'simulator-omron-g5v1',pins,coilRating:{voltage,resistance},
   terminals:pins.map((id,i)=>({id,label:id+' '+labels[i],name:labels[i]})),
   labels:points.map(([x,y],i)=>[pins[i]+' '+labels[i],x,y+(y===60?15:-8)]),
   switchedContacts:{released:[[2,3,4]],energized:[[2,3,5]]},
   contactPaths:{released:'M 20 -5 L 0 20',energized:'M 20 -5 L 60 20'},
   fields:{energized:{type:'choice',default:'false',choices:{false:'Released',true:'Energized'},label:'Unwired coil state'}},
   previewBounds:'-108 -79 196 161',
   specifications:{'Coil voltage':voltage+' V DC','Coil resistance':resistance+' Ω',
     'Resistive DC contact rating':'1 A at 24 V DC',Datasheet:'https://omronfs.omron.com/en_US/ecb/products/pdf/en-g5v_1.pdf'},
   documentation:'Pins 5 and 6 share the common contact. Run models direct, non-polar DC coil drive with separate ideal pickup and release thresholds. Contact bounce and coil transients are outside the model.'
 };
 parts[id]=[name,order,path,points];
}
{
 const type='simulator:relay.omron-g5v1-dc12-coil-only',name='Omron G5V-1 DC12 coil';
 const pins=['COIL1','COIL2'];
 sourceParts[type]={source:'AdigunSimulator',revision:'35e9dee2a628e47568270b56251c8bd4d6b07563',
   discipline:'Electronics',category:'Relays and contactors',family:'Omron G5V-1 signal relays',manufacturer:'Omron',
   model:name,short:'DC12 coil',prefix:'K',modelId:'simulator-dc12-coil',pins,
   terminals:pins.map(id=>({id,label:id,kind:'power'})),previewBounds:'-70 -45 140 90',
   documentation:'Coil-only source symbol. Edit nominal voltage, resistance and optional inductance in Value. DC reports pickup at 80% of nominal voltage. RLC analysis models inductive current decay.'};
 parts[type]=[name,'12 V; 960 Ω; L 1.63 H',
   'M -60 0 H -28 M 28 0 H 60 M -28 -20 H 28 V 20 H -28 Z M -21 9 L 21 -9',[[-60,0],[60,0]]];
}
{
 const id='simulator:diode.rectifier-1n4007',name='Vishay 1N4007 · Axial rectifier';
 const pins=['1','2'];
 sourceParts[id]={
   source:'AdigunSimulator',revision:'35e9dee2a628e47568270b56251c8bd4d6b07563',
   discipline:'Electronics',category:'Diodes',family:'General-purpose rectifiers',
   manufacturer:'Vishay',model:name,short:'1N4007',prefix:'D',package:'DO-41 (DO-204AL)',
   modelId:'simulator-1n4007',pins,terminals:[{id:'1',label:'A',name:'Anode'},{id:'2',label:'K',name:'Cathode'}],
   labels:[['A',-49,-9],['K',49,-9]],
   fields:{forwardDrop:{type:'number',default:0.7,min:0.1,max:1.5,label:'Model forward drop (V)'}},
   specifications:{'Repetitive reverse voltage':'1000 V','Average rectified current':'1 A',
     Datasheet:'https://www.vishay.com/docs/88503/1n4001.pdf'},
   documentation:'Run checks direct reverse bias or estimates forward current with one series resistor. This fixed-drop model covers steady-state wiring. Flyback transients and reverse recovery are outside its scope.'
 };
 parts[id]=[name,'1N4007',parts.D[2],[[-60,0],[60,0]]];
}
{
 const id='simulator:onsemi.1n5821-boost',name='onsemi 1N5821 · Schottky rectifier';
 const pins=['1','2'];
 sourceParts[id]={
   source:'AdigunSimulator',revision:'35e9dee2a628e47568270b56251c8bd4d6b07563',
   discipline:'Electronics',category:'Diodes',family:'Schottky rectifiers',
   manufacturer:'onsemi',model:name,short:'1N5821',prefix:'D',package:'DO-201AD',
   modelId:'simulator-boost-schottky',pins,terminals:[{id:'1',label:'A',name:'Anode'},{id:'2',label:'K',name:'Cathode'}],
   labels:[['A',-49,-9],['K',49,-9]],
   fields:{forwardDrop:{type:'number',default:0.3,min:0.1,max:1.5,label:'Model forward drop (V)'}},
   specifications:{'Repetitive reverse voltage':'30 V','Average rectified current':'3 A',
     Datasheet:'https://www.onsemi.com/pdf/datasheet/1n5820-d.pdf'},
   documentation:'Fixed forward drop for the LM2577 boost estimate.'
 };
 parts[id]=[name,'1N5821','M -60 0 H -16 M -16 -18 V 18 L 16 0 Z M 16 -18 H 23 M 16 -18 V 18 H 9 M 16 0 H 60',[[-60,0],[60,0]]];
 const alternate='simulator:onsemi.1n5822-boost',alternateName='onsemi 1N5822G · Schottky rectifier';
 sourceParts[alternate]={...sourceParts[id],model:alternateName,short:'1N5822G',
   fields:{forwardDrop:{...sourceParts[id].fields.forwardDrop,default:.5}},
   specifications:{...sourceParts[id].specifications,'Repetitive reverse voltage':'40 V'}};
 parts[alternate]=[alternateName,'Vf 0.5 V; 1N5822G',parts[id][2],parts[id][3]];
}
{
 const id='simulator:output.boost-converter-report',name='LM2577 · CCM output and ripple probe';
 sourceParts[id]={source:'AdigunSimulator',revision:'35e9dee2a628e47568270b56251c8bd4d6b07563',
   discipline:'Electronics',category:'Instruments',family:'Converter measurements',model:name,short:'CCM output probe',
   prefix:'SCOPE',modelId:'ideal-terminal-block',pins:['VOUT','GND'],wiring:[],
   terminals:[{id:'VOUT',label:'VOUT'},{id:'GND',label:'GND'}],
   labels:[['VOUT',-48,-10],['GND',47,-10]],previewBounds:'-72 -44 144 88',
   documentation:'Connect across the verified LM2577 output and return to show the calculated DC output and peak-to-peak ripple.'};
 parts[id]=[name,'Average CCM and output-ripple estimate','M -60 0 H -42 M 42 0 H 60 M -42 -30 H 42 V 30 H -42 Z M -32 15 H 32 M -32 -11 H 32',[[-60,0],[60,0]]];
}
{
 const id='simulator:connector.boost-output-2';
 const name='Phoenix Contact MSTBA 2,5/2-G-5,08 · Boost output header';
 const pins=['1','2'];
 sourceParts[id]={
   source:'AdigunSimulator',revision:'35e9dee2a628e47568270b56251c8bd4d6b07563',
   discipline:'Electronics',category:'Connectors',family:'Phoenix Contact MSTBA PCB headers',
   manufacturer:'Phoenix Contact',model:name,short:'1757242',prefix:'J',package:'MSTBA 2,5/2-G-5,08',
   modelId:'ideal-terminal-block',pins,wiring:[],
   terminals:[{id:'1',label:'VOUT',name:'Boost output'},{id:'2',label:'GND',name:'Output return'}],
   labels:[['1 VOUT',-30,-35],['2 GND',30,-35]],previewBounds:'-70 -48 140 90',
   specifications:{'Order number':'1757242','Pitch':'5.08 mm','Nominal current':'12 A',
     'Rated voltage (III/2)':'320 V',
     Datasheet:'https://www.phoenixcontact.com/en-us/products/pcb-header-mstba-25-2-g-508-1757242'},
   documentation:'The Simulator boost reference assigns pin 1 to VOUT and pin 2 to GND. Each pin joins only wires attached to its own contact.'
 };
 parts[id]=[name,'1757242',
   'M -45 -23 H 45 V 23 H -45 Z M -45 -13 H 45 M -60 0 H -24 M 24 0 H 60 M -30 0 a 6 6 0 1 0 12 0 a 6 6 0 1 0 -12 0 M 18 0 a 6 6 0 1 0 12 0 a 6 6 0 1 0 -12 0',
   [[-60,0],[60,0]]];
}
for(const asset of simulatorSamtecHeaders){
 const order=asset.partId.slice('samtec.'.length).toUpperCase(),id='simulator:'+asset.partId;
 const name='Samtec '+order+' · Single-row header';
 const pitch=asset.pads.length===2?120:asset.pads.length<5?40:20;
 const top=-Math.floor(asset.pads.length/2)*pitch,bottom=top+(asset.pads.length-1)*pitch;
 const points=asset.pads.map((_,i)=>[-60,top+i*pitch]);
 const path='M -35 '+(top-14)+' H 29 V '+(bottom+14)+' H -35 Z '+points.map(([,y])=>'M -60 '+y+' H -11').join(' ');
 sourceParts[id]={
   source:'AdigunSimulator',revision:'af52164a13a38ccab4f69950ea689ddda0e143ca',
   discipline:'Electronics',category:'Connectors',family:'Samtec TSW headers',
   manufacturer:'Samtec',model:name,short:order,prefix:'J',modelId:'ideal-terminal-block',
   pins:asset.pads.map(pad=>pad.number),terminals:asset.pads.map(pad=>({id:pad.number,label:pad.number,name:'Header pin '+pad.number})),
   wiring:[],fields:{marking:{type:'string',default:'',maximumLength:40}},
   package:asset.package,
   specifications:{Positions:asset.pads.length,'Pin pitch':{value:2.54,unit:'mm'},
     'Educational pad diameter':{value:asset.padPattern.diameterMm,unit:'mm'},
     'Educational drill diameter':{value:asset.padPattern.drillMm,unit:'mm'},
     'Product drawing':asset.packageOutline.sourceUrl,'Footprint reference':asset.padPattern.drillSourceUrl},
   circles:points.map(([,y])=>[-7,y,4,'none']),
   labels:points.map(([,y],i)=>[asset.pads[i].number,14,y+4]),
   previewBounds:'-69 '+(top-20)+' 106 '+(bottom-top+40),
   documentation:'All numbered header contacts are electrically independent.'
 };
 parts[id]=[name,order,path,points];
}
{
 const header='simulator:samtec.tsw-102-07-t-s',id='simulator:input.uart-frame-source';
 const name='Samtec TSW-102-07-T-S · External UART frame input';
 sourceParts[id]={...sourceParts[header],model:name,short:'UART frame input',prefix:'SIG',
   fields:{frameBits:{type:'string',label:'10 frame bits',default:'0,1,0,1,0,0,1,0,1,1',maximumLength:40},
     baud:{type:'number',label:'Baud rate',default:9600,min:300,max:1000000}},
   documentation:'Pin 1 supplies the configured ideal external UART frame. Pin 2 is the common return.'};
 parts[id]=[name,'Bits 0,1,0,1,0,0,1,0,1,1; Baud 9600',...parts[header].slice(2)];
}
for(const [catalog,manufacturer,description,symbol,unit,rating,ratingUnit] of [
 [simulatorVishayCrcw,'Vishay','Thick-film chip resistor','R','Ω','Temperature coefficient','ppm/K'],
 [simulatorKemetC0g,'KEMET','C0G multilayer ceramic capacitor','C','pF','Rated DC voltage','V']
]){
 const resistor=symbol==='R';
 for(const [sourceId,order,pack,nominal,tolerance,secondary,datasheetIndex] of catalog.rows){
   const id='simulator:'+sourceId,pins=['1','2'];
   const name=manufacturer+' '+order+' · '+description;
   sourceParts[id]={
     source:'AdigunSimulator',revision:'af52164a13a38ccab4f69950ea689ddda0e143ca',
     discipline:'Electronics',category:'Passive components',family:manufacturer+' '+pack,
     manufacturer,model:name,short:order,prefix:symbol,modelId:resistor?'simulator-vishay-resistor':'simulator-kemet-capacitor',
     pins,terminals:pins.map(id=>({id,label:id,name:'Terminal '+id})),package:pack,tolerance,
     specifications:{[resistor?'Nominal resistance':'Nominal capacitance']:{value:nominal,unit},
       Tolerance:{value:tolerance,unit:'%'},[rating]:{value:secondary,unit:ratingUnit},Datasheet:catalog.datasheets[datasheetIndex]},
     documentation:resistor?'The DC solver uses the editable resistance.':'The DC solver treats this capacitor as an open circuit at steady state.'
   };
   parts[id]=[name,String(nominal)+unit,parts[symbol][2],[[-60,0],[60,0]]];
 }
}
for(const [sourceId,order,type,pack,datasheet,terminals,layoutIndex] of simulatorCoilcraftTransformers.rows){
 const id='simulator:'+sourceId,layout=simulatorCoilcraftTransformers.layouts[layoutIndex];
 const [left,top,width,height]=layout.view,cx=left+width/2,cy=top+height/2;
 const pins=terminals.map(([id])=>id),coords=pins.map(id=>layout.coords[id]);
 const twoTerminal=coords.length===2;
 const scale=Math.max(1.4,...coords.flatMap(([x,y],i)=>coords.slice(i+1).map(([otherX,otherY])=>{
   const distance=Math.max(Math.abs(x-otherX),Math.abs(y-otherY));
   return distance>0?(twoTerminal?120:20)/distance:1.4;
 })));
 const native=coords.map(([x,y])=>[(x-cx)*scale,(y-cy)*scale]);
 const points=native.map(([x,y],i)=>[(coords[i][0]<coords[i][2]?Math.floor(x/20):Math.ceil(x/20))*20,Math.round(y/20)*20]);
 const leads=points.map(([x,y],i)=>{
   const [nx,ny]=native[i];
   return 'M '+x+' '+y+' V '+ny+' H '+nx;
 }).join(' ');
 const pad=30,viewWidth=scale*width+2*pad,viewHeight=scale*height+2*pad;
 const groups=new Map();
 for(const [[,description],i] of terminals.map((pin,index)=>[pin,index])){
   const winding=description.match(/^(Primary(?: \d+)?|Secondary(?: \d+)?|Auxiliary|Bias|Sync) /)?.[1];
   if(!winding||description.startsWith('No winding'))continue;
   if(!groups.has(winding))groups.set(winding,[]);
   groups.get(winding).push(i);
 }
 const name='Coilcraft '+order+' · '+type;
 const wiring=[...groups.values()].filter(group=>group.length>1);
 sourceParts[id]={
   source:'AdigunSimulator',revision:'af52164a13a38ccab4f69950ea689ddda0e143ca',
   discipline:'Electronics',category:'Passive components',family:'Coilcraft '+type.toLowerCase()+'s',
   manufacturer:'Coilcraft',model:name,short:order,prefix:'T',modelId:'ideal-terminal-block',
   pins,terminals:terminals.map(([id,name])=>({id,label:id,name})),package:pack,wiring,
   specifications:{Datasheet:datasheet},labels:points.map(([x,y],i)=>[pins[i],x,y-6]),
   nativeSchematicArt:{path:layout.paths,shapes:layout.shapes,transform:'scale('+scale+') translate('+(-cx)+' '+(-cy)+')'},
   previewBounds:[-viewWidth/2,-viewHeight/2,viewWidth,viewHeight].join(' '),
   documentation:'Schematic continuity follows the source winding and tap map. Separate windings remain isolated. Induced voltage and current are outside this model.'
 };
 parts[id]=[name,order,leads,points];
}
for(const entry of simulatorCoilcraftInductors){
 const id='simulator:'+entry.id,pins=Object.keys(entry.pins);
 const name='Coilcraft '+entry.order+' · Shielded power inductor',series=entry.order.split('-')[0];
 sourceParts[id]={
   source:'AdigunSimulator',revision:'af52164a13a38ccab4f69950ea689ddda0e143ca',
   discipline:'Electronics',category:'Passive components',family:'Coilcraft '+series+' power inductors',
   manufacturer:'Coilcraft',model:name,short:entry.order,prefix:'L',modelId:'simulator-coilcraft-ideal-inductor',
   pins,terminals:pins.map(id=>({id,label:id,name:entry.pins[id]})),package:entry.package,
   fields:{inductanceMicrohenries:{type:'number',default:entry.inductance,min:0.000001,max:1000000,label:'Model inductance (µH)'},
     analysisFrequencyHz:{type:'number',default:100000,min:1,max:100000000,label:'Model frequency (Hz)'}},
   specifications:{'Nominal inductance':{value:entry.inductance,unit:'µH'},
     Tolerance:{value:entry.tolerance,unit:'%'},Datasheet:entry.datasheet},
   documentation:'Run calculates ideal inductive reactance at the selected frequency and inductance. Parasitic loss, saturation and self-resonance are outside this model.'
 };
 const path='M -60 0 H -36 A 9 12 0 0 1 -18 0 A 9 12 0 0 1 0 0 A 9 12 0 0 1 18 0 A 9 12 0 0 1 36 0 H 60';
 parts[id]=[name,entry.inductance+'µH',path,[[-60,0],[60,0]]];
}
// Typical winding resistance in ohms from the Coilcraft XGL short-form catalog.
const xglWindingResistance={
 'coilcraft.xgl4020-400mec':0.00066,
 'coilcraft.xgl5020-500mec':0.00065,
 'coilcraft.xgl5030-550mec':0.00062
};
for(const [id,source] of Object.entries(coilcraftParts)){
 source.terminals=source.pins.map((name,index)=>({id:String(index+1),label:String(index+1),name,kind:'passive'}));
 const model=coilcraftAcModels[id];
 if(model){
   source.modelId='simulator-xgl-impedance';source.acModel=model;
   source.fields={...source.fields,analysisFrequencyHz:{type:'number',default:100000,min:100000,max:model.maxMHz*1e6,label:'Impedance frequency (Hz)'}};
   source.specifications={...source.specifications,'Small-signal frequency range':'100 kHz–'+model.maxMHz+' MHz','SPICE reference':model.url};
   source.documentation='Run reports the component impedance at the selected frequency using the catalog small-signal model.';
 }else if(Object.hasOwn(xglWindingResistance,id)){
   source.modelId='simulator-xgl-winding';
   source.dcResistanceOhm=xglWindingResistance[id];
   source.specifications={...source.specifications,'Typical winding resistance':{value:source.dcResistanceOhm,unit:'Ω'},
     'Resistance reference':'https://www.coilcraft.com/getmedia/d46871f9-0aed-4757-ae22-69277909da05/ShortFormCatalog.pdf#page=25'};
   source.documentation='DC and RLC transient use nominal inductance and catalog winding resistance. Frequency-dependent AC modeling is unavailable.';
 }
 parts[id]=[
   source.manufacturer+' '+source.model+' shielded power inductor',
   source.inductance+'µH',
   source.path,
   [[-60,0],[60,0]]
 ];
}
function terminalBlockPart(entry){
 const {terminals,nodeGroups}=entry;
 const width=Math.max(...terminals.map(pin=>Math.abs(pin.x)))*2;
 const levels=[...new Set(terminals.map(pin=>pin.y))].sort((a,b)=>a-b);
 const stagger=Math.min(Infinity,...levels.slice(1).map((y,i)=>y-levels[i]));
 const scale=Math.max(120/width,20/stagger);
 const grid=value=>Math.round(value*scale/20)*20;
 const pinPoints=terminals.map(pin=>[grid(pin.x),grid(pin.y)]);
 if(new Set(pinPoints.map(pin=>pin.join(','))).size!==pinPoints.length)throw Error('Overlapping terminals for '+entry.componentId);
 const protectiveEarth=entry.family==='protective-earth-terminal';
 const disconnect=entry.family==='disconnect-terminal';
 const common=!protectiveEarth&&nodeGroups.some(group=>group.length>2);
 const edge=15*scale;
 const paths=[],circles=[],labels=[];
 const line=(x,y,X,Y)=>paths.push('M'+x+' '+y+'L'+X+' '+Y);
 const rect=(x,y,w,h)=>paths.push('M'+x+' '+y+'h'+w+'v'+h+'h'+(-w)+'z');
 if(disconnect){
   labels.push(['1',-60,-12],['2',60,-12]);
 }else if(protectiveEarth){
   rect(-edge,-11*scale,2*edge,22*scale);
   labels.push(['PE',0,3*scale]);
   line(0,11*scale,0,18*scale);
   for(const [halfWidth,height] of [[10,18],[6,22],[2,26]]){
     line(-halfWidth*scale,height*scale,halfWidth*scale,height*scale);
   }
 }else if(common){
   const top=grid(levels[0]),bottom=grid(levels.at(-1));
   rect(-22*scale,top-7*scale,44*scale,bottom-top+14*scale);
   line(0,top,0,bottom);
   for(const y of levels)circles.push([0,grid(y),2*scale]);
   labels.push([entry.model,0,top-12*scale]);
 }else{
   levels.forEach((y,index)=>{
     rect(-edge,grid(y)-10*scale,2*edge,20*scale);
     labels.push([levels.length===1?entry.model:String(index+1),0,grid(y)+3*scale]);
   });
 }
 if(disconnect)circles.push([-12*scale,0,2*scale],[12*scale,0,2*scale]);
 pinPoints.forEach(([x,y],index)=>{
   line(x,y,common?0:Math.sign(x)*(disconnect?12*scale:edge),y);
   circles.push([x,y,3*scale]);
   if(!protectiveEarth&&!disconnect)labels.push([terminals[index].localNumber,x,y-(common?6:8)*scale]);
 });
 return {
   source:'AdigunAiAutoCad',revision:autoCadRevision,discipline:'Electrical',
   category:entry.category,family:disconnect?'Disconnect terminals':protectiveEarth?'Protective-earth terminals':'Feed-through terminals',
   knife:disconnect?{open:'M'+(-12*scale)+' 0L'+(12*scale)+' '+(-11*scale),closed:'M'+(-12*scale)+' 0H'+(12*scale)}:null,modelId:'ideal-terminal-block',orderCode:entry.orderCode,short:entry.orderCode,prefix:'X',
   manufacturer:entry.manufacturer,model:entry.model,package:entry.geometry.view,
   pins:terminals.map(pin=>pin.name),terminals,
   wiring:nodeGroups.map(group=>group.map(id=>terminals.findIndex(pin=>pin.id===id))),
   schematic:entry.geometry.id,fields:entry.editableProperties,specifications:entry.specifications,
   evidence:entry.sourceEvidence,circles,labels,path:paths.join(' '),pinPoints
 };
}
for(const entry of [...feedthroughTerminals,...protectiveEarthTerminals,...disconnectTerminals]){
 const id='autocad:'+entry.componentId;
 const source=terminalBlockPart(entry);
 sourceParts[id]=source;
 parts[id]=[entry.manufacturer+' '+entry.model+' '+entry.function,entry.orderCode,source.path,source.pinPoints];
}
const cylindricalFuses=[
 {links:cylindricalCh10x38,artwork:{symbol:'fuse.eti.ch10x38.v1',path:'M -60 0 H 60 M -25 -10 H 25 V 10 H -25 Z',circles:[[-60,0,4.3],[60,0,4.3]]}},
 cylindricalFuse1, cylindricalFuse2, cylindricalFuse3, cylindricalFuse4, cylindricalFuse5, cylindricalFuse6, cylindricalFuse7, cylindricalFuse8, cylindricalFuse9
];
function addEtiFuse(entry,artwork,family){
 const id='autocad:'+entry.id;
 const {manufacturerPartNumber,model}=entry,pins=artwork.pins??entry.pins;
 const points=pins.map(({x,y})=>[Math.round(x/12)*20,Math.round(y/12)*20]);
 const indicator=artwork.indicator&&Object.fromEntries(Object.entries(artwork.indicator).map(([key,pinId])=>[key,pins.findIndex(pin=>pin.id===pinId)]));
 sourceParts[id]={
   source:'AdigunAiAutoCad',revision:autoCadRevision,discipline:'Electrical',
   category:'Protection Devices',family,
   manufacturer:'ETI',model,short:manufacturerPartNumber,prefix:'F',modelId:'ideal-fuse-link',
   pins:pins.map(pin=>pin.localNumber),terminals:pins,schematic:artwork.symbol,
   fields:{...entry.instanceProperties,switchingStep:{type:'choice',default:'1',label:'Fuse state',
     choices:{'1':'Fuse intact','2':'Fuse operated'}}},specifications:entry.specifications,evidence:entry.sources,
   circles:artwork.circles,numberingNote:artwork.numberingNote,
   ...(indicator?{fuseIndicator:indicator,labels:pins.slice(2).map((pin,index)=>[pin.localNumber,points[index+2][0],94]),
     previewBounds:'-68 -24 136 126'}:{}),
   documentation:'Ideal continuity follows the selected fuse state. Automatic operation and clearing time are excluded.'+
     (indicator?' The indicator switch follows the same state.':'')
 };
 const indicatorLeads=indicator?' M 0 80 V 46 M -40 80 V 38 H -16 M 40 80 V 38 H 16':'';
 parts[id]=['ETI '+model+' · '+manufacturerPartNumber,manufacturerPartNumber,artwork.path+indicatorLeads,points];
}
for(const {links,artwork} of cylindricalFuses)for(const entry of links){
 addEtiFuse(entry,artwork,'Cylindrical fuse links');
}
for(const entry of longBodyNhLinks){
 const slotted=/\.nh[su]/.test(entry.schematic);
 const pins=['left','right'].map((side,index)=>({
   id:'blade-'+side,localNumber:index?'R':'L',name:(index?'Right':'Left')+(slotted?' slotted':'')+' blade contact',
   x:index?36:-36,y:0,electricalType:'passive',connectionType:slotted?'slotted-blade':'knife-blade'
 }));
 addEtiFuse(entry,{...cylindricalFuses[0].artwork,pins,symbol:entry.schematic},'Knife-blade fuse links');
}
const knifeBladeFuses=[
 nh000, nh00, nh1c, nh1, nh2c, nh2, nh3, nh4a, nh0, nh3c,
 nhs1110, nh1K, nhs2110, nh2K, nhs3110, nh3K, nh4,
 greenProtectNh, greenProtectNhG, greenProtectNhS, greenProtectNhU
];
for(const {links,artwork} of knifeBladeFuses)for(const entry of links){
 addEtiFuse(entry,artwork,'Knife-blade fuse links');
}
const semiconductorFuses=[
 semiconductorCh10x38, semiconductorCh14x51, semiconductorCh14x51P, semiconductorCh22x58, semiconductorCh22x58P, semiconductorCh10x85, semiconductorCh10x85su, semiconductorCh10x38su,
 semiconductorUltraquickSlottedBlade, semiconductorUltraquickKnifeBlade, semiconductorUltraquickThreadedStud, semiconductorUltraquickBoltedLug, semiconductorUltraquickThreadedTerminal,
 semiconductorGreenProtectNhS, semiconductorGreenProtectNhU, semiconductorGreenProtectNhG, semiconductorGreenProtectNhSIndicator, semiconductorGreenProtectNhUIndicator,
 semiconductorGreenProtectNhGIndicator, semiconductorGreenProtectNhE, semiconductorGreenProtectNhEIndicator, semiconductorGreenProtectNh
];
for(const {links,artwork} of semiconductorFuses)for(const entry of links){
 addEtiFuse(entry,artwork,'Semiconductor fuse links');
}
for(const {links,artwork} of [...mediumVoltageFuses1,...mediumVoltageFuses2,...mediumVoltageFuses3,...mediumVoltageFuses4,...mediumVoltageFuses5]){
 for(const entry of links)addEtiFuse(entry,artwork,'Medium-voltage fuse links');
}
for(const {links,artwork} of bottleFuses)for(const entry of links){
 addEtiFuse(entry,artwork,'Bottle fuse links');
}
function fuseSocketFields(pairs){
 return Object.fromEntries(pairs.map((_,index)=>['fusePole'+(index+1),{
   type:'choice',default:'empty',label:'Fuse pole '+(index+1),
   choices:{empty:'Empty',intact:'Fuse intact',operated:'Fuse operated'}
 }]));
}
for(const {artwork,bases} of [...singlePoleFuseBases,...threePoleFuseBases]){
 const {pins,segments,circles,groups}=artwork;
 const scale=value=>Number((value*5/3).toFixed(3));
 const points=pins.map(({x,y})=>[Math.round(x/12)*20,Math.round(y/12)*20]);
 const coordinate=(x,y)=>{
   const index=pins.findIndex(pin=>pin.x===x&&pin.y===y);
   return index<0?[scale(x),scale(y)]:points[index];
 };
 const path=segments.map(([x,y,a,b])=>`M ${coordinate(x,y).join(' ')} L ${coordinate(a,b).join(' ')}`).join(' ');
 const wiring=groups.map(group=>group.map(id=>pins.findIndex(pin=>pin.id===id)));
 const fuseSocketPairs=pins.flatMap(({id},index)=>{
   const pole=id.match(/^terminal-a(\d+)(?:\.1)?$/)?.[1];
   if(!pole)return [];
   const opposite=pins.findIndex(pin=>pin.id==='terminal-b'+pole||pin.id==='terminal-b'+pole+'.1');
   return [[index,opposite]];
 });
 const extent=Math.max(60,...points.flat().map(Math.abs))+14;
 for(const entry of bases){
   const id='autocad:'+entry.id;
   sourceParts[id]={
     source:'AdigunAiAutoCad',revision:autoCadRevision,discipline:'Electrical',
     category:'Protection Devices',family:'NH fuse bases',manufacturer:'ETI',model:entry.model,
     orderCode:entry.manufacturerPartNumber,short:entry.manufacturerPartNumber,prefix:'F',pins:pins.map(pin=>pin.localNumber),terminals:pins,
     schematic:artwork.symbol,numberingNote:artwork.numberingNote,wiring,fuseSocketPairs,modelId:'ideal-fuse-holder',
     fields:{...entry.instanceProperties,...fuseSocketFields(fuseSocketPairs)},specifications:entry.specifications,evidence:entry.sources,
     circles:circles.map(circle=>circle.map(scale)),previewBounds:`${-extent} ${-extent} ${2*extent} ${2*extent}`,
     labels:points.map(([x,y],index)=>[pins[index].localNumber,x,y+Math.sign(y)*10]),
     documentation:'Only poles with an intact fuse conduct across the socket. Twin conductor entries on the same end share a terminal.'
   };
   parts[id]=['ETI '+entry.model+' · '+entry.manufacturerPartNumber,entry.manufacturerPartNumber,path,points];
 }
}
for(const entry of fuseHolders){
 const {pins,id:schematic,numberingNote}=entry.symbol;
 const points=pins.map(({x,y})=>[Math.round(x/12)*20,Math.round(y/12)*20]);
 const paths=[],circles=[],labels=[];
 const fuseSocketPairs=[];
 for(let index=0;index<pins.length;index+=2){
   fuseSocketPairs.push([index,index+1]);
   const [x,top]=points[index],bottom=points[index+1][1];
   // AiAutoCad cylindrical-fuse-holder: open cartridge sockets and terminal leads.
   paths.push(`M ${x-12} -20 H ${x+12} V 20 H ${x-12} Z M ${x} ${top} V -20 M ${x} 20 V ${bottom}`);
   circles.push([x,-16.67,2.67],[x,16.67,2.67]);
   labels.push([pins[index].localNumber,x+13,top+7],[pins[index+1].localNumber,x+13,bottom-3]);
 }
 const id='autocad:'+entry.id;
 sourceParts[id]={
   source:'AdigunAiAutoCad',revision:autoCadRevision,discipline:'Electrical',
   category:'Protection Devices',family:'Cylindrical fuse holders',manufacturer:'ETI',model:entry.model,
   orderCode:entry.manufacturerPartNumber,short:entry.manufacturerPartNumber,prefix:'F',pins:pins.map(pin=>pin.localNumber),terminals:pins,
   schematic,numberingNote,fuseSocketPairs,wiring:[],modelId:'ideal-fuse-holder',
   fields:{...entry.instanceProperties,...fuseSocketFields(fuseSocketPairs)},specifications:entry.specifications,evidence:entry.sources,
   circles,labels,previewBounds:'-60 -70 120 140',
   documentation:'Only poles with an intact fuse conduct across the socket.'
 };
 parts[id]=['ETI '+entry.model+' · '+entry.manufacturerPartNumber,entry.manufacturerPartNumber,paths.join(' '),points];
}
const miniatureBreakerVariants=[
 ...etimat6SinglePole,...etimat6SinglePoleNeutral,...etimat6DoublePole,...etimat6ThreePole,...etimat6ThreePoleNeutral,
 ...etimatp10Qc3pN, ...etimatp10Dc1p, ...etimatp10Dc2p, ...etimatp61p, ...etimatp61pN, ...etimatp62p, ...etimatp63pN,
 ...etimatp101p, ...etimatp101pN, ...etimatp102p, ...etimatp103p, ...etimatp103pN, ...etimat101p, ...etimat102p,
 ...etimat103p, ...etimat103pN, ...etimat104p, ...etimat101pN, ...etimatp63p, ...etimat1n1pN
];
const moldedCaseBreakerVariants=[...eb23p, ...eb24p, ...eb2s3p, ...eb2s4p];
const residualBreakerVariants=[
 ...residualKzs4m3pN, ...residualKzs4m2p, ...residualKzs4m3p, ...residualKzs2m1pN, ...residualKzs2m2p2p, ...residualKzs1mUni1pN,
 ...residualKzs1mFn1pN, ...residualKzsafdd2p, ...residualEfi2NeutralRight, ...residualEfi2NeutralLeft, ...residualEfi4NeutralRight, ...residualEfi4NeutralLeft
];
for(const {artwork,breakers} of [...miniatureBreakerVariants,...moldedCaseBreakerVariants,...residualBreakerVariants]){
 const {pins,segments,circles,groups}=artwork;
 const scale=value=>Number((value*10/7).toFixed(3));
 const points=pins.map(({x,y})=>[Math.round(scale(x)/20)*20,Math.round(scale(y)/20)*20]);
 const coordinate=(x,y)=>{
   const index=pins.findIndex(pin=>pin.x===x&&pin.y===y);
   return index<0?[scale(x),scale(y)]:points[index];
 };
 const drawSegments=lines=>lines.map(([x,y,a,b])=>`M ${coordinate(x,y).join(' ')} L ${coordinate(a,b).join(' ')}`).join(' ');
 const terminalIndex=id=>pins.findIndex(pin=>pin.id===id);
 const wiring=groups.map(group=>group.map(terminalIndex));
 const residual=artwork.symbol.match(/^(rccb|breaker\.eti\.kzs)/)?.[1];
 const family=residual?(residual==='rccb'?'Residual-current switches':'Residual-current circuit breakers'):
   artwork.symbol.startsWith('breaker.eti.eb2')?'Molded-case circuit breakers':'Miniature circuit breakers';
 const drawnContacts=!artwork.sequence?segments.flatMap(([x,y,a,b],index)=>{
   if(x===a||y===b)return [];
   const lower=segments.find(([x1,y1,x2])=>x1===x&&y1===y&&x2===x);
   const upper=segments.find(([x1,y1,x2,y2])=>x1===x&&x2===x&&y1<y2&&y2<y);
   if(!lower||!upper)return [];
   const upperPin=pins.find(pin=>pin.x===x&&pin.y===upper[1]);
   const lowerPin=pins.find(pin=>pin.x===x&&pin.y===lower[3]);
   return upperPin&&lowerPin?[{index,top:upper[3],pins:[upperPin.id,lowerPin.id]}]:[];
 }):[];
 const switchedPins=new Set(drawnContacts.flatMap(contact=>contact.pins));
 const fixedPins=new Set(groups.flat());
 const inferredContacts=drawnContacts.length>0&&switchedPins.size===drawnContacts.length*2&&
   [...switchedPins].every(id=>!fixedPins.has(id))&&
   pins.every(({id})=>switchedPins.has(id)||fixedPins.has(id)||id==='lead-FE-white');
 const sequence=artwork.sequence??(inferredContacts?[[],drawnContacts.map(contact=>contact.pins)]:undefined);
 const switchingSequence=sequence?.map(step=>step.map(group=>group.map(terminalIndex)));
 const closed=switchingSequence?(artwork.closedSegments??segments.map(([x,y,a,b],index)=>{
   const contact=drawnContacts.find(contact=>contact.index===index);
   if(inferredContacts&&contact)return [x,y,x,contact.top];
   return artwork.sequence&&index%3===2?[x,y,x,-12]:[x,y,a,b];
 })):null;
 const extent=Math.max(60,...points.flat().map(Math.abs))+14;
 for(const entry of breakers){
   const id='autocad:'+entry.id;
   const labels=points.map(([x,y],index)=>{
     const pin=pins[index];
     return [(pin.manufacturerMarking??pin.localNumber)+(pin.polarity??''),x,y+Math.sign(y)*10];
   });
   if(residual){
     const rating=entry.specifications;
     labels.push([rating.tripCurve?rating.tripCurve.value+rating.nominalCurrent.value:rating.nominalCurrent.value+' A',0,-92]);
     labels.push([rating.residualCurrentType.value+' · '+rating.ratedResidualCurrent.value+' mA'+(rating.arcFaultDetection?.value?' · AFDD':''),0,92]);
   }
   sourceParts[id]={
     source:'AdigunAiAutoCad',revision:autoCadRevision,discipline:'Electrical',
     category:'Protection Devices',family,manufacturer:'ETI',model:entry.model,
     orderCode:entry.manufacturerPartNumber,short:entry.manufacturerPartNumber,prefix:'Q',pins:pins.map(pin=>pin.localNumber),terminals:pins,
     schematic:artwork.symbol,numberingNote:artwork.numberingNote,wiring,switchingSequence,
     switchedPath:switchingSequence?drawSegments(closed):undefined,
     fields:inferredContacts?{...entry.instanceProperties,switchingStep:{type:'choice',default:'1',label:'Breaker position',
       choices:{'1':'Open','2':'Closed'}}}:entry.instanceProperties,
     specifications:entry.specifications,evidence:entry.sources,
     circles:circles.map(([x,y,r])=>[...coordinate(x,y),scale(r)]),
     labels,
     previewBounds:residual?`${-extent} -108 ${2*extent} 216`:`${-extent} ${-extent} ${2*extent} ${2*extent}`
   };
   parts[id]=['ETI '+entry.model+' · '+entry.manufacturerPartNumber,entry.manufacturerPartNumber,drawSegments(segments),points];
 }
}
const etiPrimaryTapVoltages={'primary-minus15':-15,'primary-0':0,'primary-plus15':15,'primary-230':230,'primary-400':400};
for(const {artwork,transformers} of [...standardCenterTap, ...euroCenterTap, ...euroDual, ...standardSingle]){
 const {pins,segments,circles,windings}=artwork;
 const scale=value=>Number((value*5/3).toFixed(3));
 const points=pins.map(({x,y})=>[Math.round(x/12)*20,Math.round(y/12)*20]);
 const coordinate=(x,y)=>{
   const index=pins.findIndex(pin=>pin.x===x&&pin.y===y);
   return index<0?[scale(x),scale(y)]:points[index];
 };
 const path=segments.map(([x,y,a,b])=>`M ${coordinate(x,y).join(' ')} L ${coordinate(a,b).join(' ')}`).join(' ');
 const extent=Math.max(60,...points.flat().map(Math.abs))+16;
 const windingTerminals=Object.fromEntries(windings.map((ids,index)=>[
   index===0?'Primary winding':'Secondary winding '+index,
   {value:ids.map(id=>pins.find(pin=>pin.id===id).localNumber).join(', ')}
 ]));
 for(const entry of transformers){
   const id='autocad:'+entry.id;
   const secondaryRating=String(entry.specifications.secondaryVoltage.value);
   const secondaryVolts=Number(secondaryRating.match(/\d+$/)?.[0]);
   sourceParts[id]={
     source:'AdigunAiAutoCad',revision:autoCadRevision,discipline:'Electrical',
     category:'Transformers',family:'Single-phase transformers',manufacturer:'ETI',model:entry.model,
     orderCode:entry.manufacturerPartNumber,short:entry.manufacturerPartNumber,prefix:'T',pins:pins.map(pin=>pin.localNumber),terminals:pins,
     schematic:artwork.symbol,numberingNote:artwork.numberingNote,
     modelId:'eti-ideal-ac-transformer',
     acTransformer:{
       primary:windings[0].map(id=>({pin:pins.findIndex(pin=>pin.id===id),voltage:etiPrimaryTapVoltages[id]})),
       secondaries:windings.slice(1).map(ids=>({pins:ids.map(id=>pins.findIndex(pin=>pin.id===id)),secondaryVolts}))
     },
     fields:entry.instanceProperties,specifications:{...entry.specifications,...windingTerminals},evidence:entry.sources,
     circles:circles.map(([x,y,r])=>[...coordinate(x,y),scale(r)]),
     labels:points.map(([x,y],index)=>[pins[index].localNumber,x,y+Math.sign(y)*11]),
     previewBounds:`${-extent} ${-extent} ${2*extent} ${2*extent}`,
     documentation:'Ideal AC model for the 230 V or 400 V primary tap with a single return tap. EURO models include the ±15 V correction taps. Winding isolation is preserved. Losses and saturation are excluded.'
   };
   parts[id]=['ETI '+entry.model+' · '+entry.manufacturerPartNumber,entry.manufacturerPartNumber,path,points];
 }
}
for(const {artwork,switches} of camSwitchVariants){
 const {pins,paths,circles,sequence,groups}=artwork;
 const scale=value=>Number((value*5/3).toFixed(3));
 const points=pins.map(({x,y})=>[Math.round(x/12)*20,Math.round(y/12)*20]);
 const coordinate=(x,y)=>{
   const index=pins.findIndex(pin=>pin.x===x&&pin.y===y);
   return index<0?[scale(x),scale(y)]:points[index];
 };
 const switchingPaths=paths.map(segments=>segments.map(([x,y,a,b])=>`M ${coordinate(x,y).join(' ')} L ${coordinate(a,b).join(' ')}`).join(' '));
 const terminalIndex=id=>pins.findIndex(pin=>pin.id===id);
 const wiring=groups.map(group=>group.map(terminalIndex));
 const switchingSequence=sequence.map(step=>step.map(group=>group.map(terminalIndex)));
 const extent=Math.max(60,...points.flat().map(Math.abs))+16;
 for(const entry of switches){
   const id='autocad:'+entry.id;
   sourceParts[id]={
     source:'AdigunAiAutoCad',revision:autoCadRevision,discipline:'Electrical',
     category:'Switches & Pushbuttons',family:'Rotary cam switches',manufacturer:'ETI',model:entry.model,
     orderCode:entry.manufacturerPartNumber,short:entry.manufacturerPartNumber,prefix:entry.referencePrefix,pins:pins.map(pin=>pin.localNumber),terminals:pins,
     schematic:artwork.symbol,wiring,switchingSequence,switchingPaths,
     fields:entry.instanceProperties,specifications:entry.specifications,evidence:entry.sources,
     circles:circles.map(([x,y,r])=>[...coordinate(x,y),scale(r)]),
     labels:points.map(([x,y],index)=>[pins[index].localNumber,x,y+Math.sign(y)*10]),
     previewBounds:`${-extent} ${-extent} ${2*extent} ${2*extent}`
   };
   parts[id]=['ETI '+entry.model+' · '+entry.manufacturerPartNumber,entry.manufacturerPartNumber,switchingPaths[0],points];
 }
}
const finderRelaySeries=[
 [40,[...finderSeries40,...finderSeries40Part2,...finderSeries40Part3,...finderSeries40Part4,...finderSeries40Part5,...finderSeries40Part6]],
 [55,[...finderSeries55,...finderSeries55Part2,...finderSeries55Part3,...finderSeries55Part4,...finderSeries55Part5,...finderSeries55Part6]],
 [60,[...finderSeries60,...finderSeries60Part2,...finderSeries60Part3]],
 [41,finderSeries41],[43,finderSeries43],[45,finderSeries45],[46,finderSeries46],
 [56,[...finderSeries56,...finderSeries56Part2]],[62,[...finderSeries62,...finderSeries62Part2]],[66,finderSeries66]
];
const relayCatalogGroups=[...finderRelaySeries.map(([series,relays])=>['Finder Series '+series,relays]),['Interface relay modules',interfaceRelays]];
const spsPhoenixRelay={"source":{"title":"Phoenix Contact PLC-RSC-24DC/21 product data","url":"https://www.phoenixcontact.com/en-de/products/relay-module-plc-rsc-24dc-21-2966171?type=pdf","terminalMapSection":"Circuit diagram"},"coilSupply":{"kind":"dc","minimumVoltageV":18.5,"maximumVoltageV":33.6},"simulationLimitations":"Ideal polarized DC control and instantaneous changeover. Coil current, diode dynamics, switching delay, contact ratings, and load protection are outside the simulation."};
for(const [family,relays] of relayCatalogGroups){
 for(const entry of relays){
   const {pins}=entry.symbol;
   const points=pins.map(({x,y})=>[Math.round(x/15)*20,Math.round(y/15)*20]);
   const point=id=>points[pins.findIndex(pin=>pin.id===id)];
   const scale=value=>Number((value*4/3).toFixed(3));
   const contacts=Array.isArray(entry.contact)?entry.contact:[entry.contact];
   const powered=entry.id==='phoenix-contact-2966171';
   const manual=(entry.manufacturer??'Finder')==='Finder';
   const operatedBlades=new Map();
   let changeoverBlade;
   const paths=[`M ${scale(-42)} -24 H ${scale(-14)} V 24 H ${scale(-42)} Z`],circles=[];
   const labels=[['K',scale(-28),5]];
   const voltage=entry.specifications.nominalCoilVoltage;
   if(voltage)labels.push([voltage.value+' '+voltage.unit,scale(-28),-35]);
   for(const coil of ['coil-a2','coil-a1']){
     const [x,y]=point(coil);
     paths.push(`M ${x} ${y} H ${scale(-42)}`);
     circles.push([x,y,3.5]);
   }
   const halfSpan=Math.max(...points.map(([,y])=>Math.abs(y)));
   const wiring=entry.symbol.internalConnections.map(group=>group.map(id=>pins.findIndex(pin=>pin.id===id)));
   if(wiring.length){
     for(const [first,second] of wiring){
       const [x,y]=points[first],[a,b]=points[second];
       paths.push(`M ${x} ${y} L ${a} ${b}`);
       circles.push([x,y,3.5],[a,b,3.5]);
     }
     const [{common,normallyClosed,normallyOpen}]=contacts;
     const x=point(common)[0],closedX=point(normallyClosed)[0],openX=point(normallyOpen)[0];
     if(manual)operatedBlades.set(paths.length,`M ${x} 20 L ${openX} -20 M -7 0 h 4 m 4 0 h 4 m 4 0 h 4 m 4 0 h 4`);
     paths.push(`M ${x} 20 L ${closedX} -20 M -7 0 h 4 m 4 0 h 4 m 4 0 h 4 m 4 0 h 4`);
     circles.push([x,20,3.5],[closedX,-20,3.5],[openX,-20,3.5]);
   }else{
    for(let y=-halfSpan;y<halfSpan;y+=8)paths.push(`M -7 ${y} v 4`);
    for(const contact of contacts){
     const [,commonY]=point(contact.common);
     for(const [id,innerX] of [[contact.common,28],[contact.normallyClosed,50],[contact.normallyOpen,50]]){
       if(!id)continue;
       const [x,y]=point(id);
       paths.push(`M ${x} ${y} H ${scale(innerX)}`);
       circles.push([x,y,3.5],[scale(innerX),y,3.5]);
     }
     const targetY=point(contact.normallyClosed??contact.normallyOpen)[1];
     if(powered)changeoverBlade=paths.length;
     if(manual){
       const operatedY=point(contact.normallyOpen??contact.normallyClosed)[1];
       operatedBlades.set(paths.length,`M ${scale(28)} ${commonY} L ${scale(contact.normallyOpen?50:46)} ${operatedY-(contact.normallyOpen?0:11)}`);
     }
     paths.push(`M ${scale(28)} ${commonY} L ${scale(contact.normallyClosed?50:46)} ${targetY-(contact.normallyClosed?0:11)}`);
    }
   }
   pins.forEach((pin,index)=>{
     const [x,y]=points[index];
     labels.push([pin.localNumber+(pin.polarity??''),x,y+(y>0?14:-8)]);
   });
   const id='autocad:'+entry.id,extent=Math.max(halfSpan,100)+20;
   const manufacturer=entry.manufacturer??'Finder';
   const switchingSequence=manual?['normallyClosed','normallyOpen'].map(key=>contacts.flatMap(contact=>
     contact[key]?[[contact.common,contact[key]].map(id=>pins.findIndex(pin=>pin.id===id))]:[])):undefined;
   sourceParts[id]={
     source:'AdigunAiAutoCad',revision:autoCadRevision,discipline:'Electrical',
     category:'Relays',family,manufacturer,model:entry.model,
     short:entry.order,prefix:'K',pins:pins.map(pin=>pin.localNumber),terminals:pins,
     schematic:entry.symbol.id,numberingNote:entry.symbol.numberingNote,wiring,switchingSequence,
     switchingPaths:manual?[paths.join(' '),paths.map((path,index)=>operatedBlades.get(index)??path).join(' ')]:undefined,
     ...(manual?{modelId:'manual-relay-contacts'}:{}),
     fields:manual?{...entry.fields,switchingStep:{type:'choice',default:'1',label:'Contact position',
       choices:{'1':'Normal contacts','2':'Alternate contacts'}}}:entry.fields,
     specifications:entry.coil?.polarity?{...entry.specifications,'Coil polarity':{
       value:entry.coil.polarity.positive+' (+), '+entry.coil.polarity.negative+' (−)'
     }}:entry.specifications,evidence:entry.evidence,circles,labels,
     previewBounds:`${-extent} ${-extent} ${extent*2} ${extent*2}`,
     documentation:[manual?'The selected contact position controls ideal continuity. Coil current and automatic switching are excluded.':
       'The schematic shows the resting contact positions. Static connectivity preserves separately wired terminals.',entry.coil?.suppression].filter(Boolean).join(' ')
   };
   parts[id]=[manufacturer+' '+entry.model+' · '+entry.order,entry.order,paths.join(' '),points];
   if(powered){
     const {common,normallyClosed,normallyOpen}=contacts[0];
     const indices=ids=>ids.map(id=>pins.findIndex(pin=>pin.id===id));
     paths[changeoverBlade]=`M ${scale(28)} ${point(common)[1]} L ${scale(50)} ${point(normallyOpen)[1]}`;
     Object.assign(sourceParts[id],{
       modelId:'sps-wired-contactor',coilTerminals:['coil-a1','coil-a2'],coilSupply:spsPhoenixRelay.coilSupply,
       switchedContacts:{released:[indices([common,normallyClosed])],energized:[indices([common,normallyOpen])]},
       energizedPath:paths.join(' '),changeoverReadout:true,documentation:spsPhoenixRelay.simulationLimitations,
       secondarySource:{name:'AdigunSPs',revision:'5c5426cc350900e8fae6dc468343de4f4e9b5781',source:spsPhoenixRelay.source}
     });
   }
 }
}
for(const {artwork,capacitors} of capacitorVariants){
 const {pins,segments,circles}=artwork;
 const scale=value=>Number((value*5/3).toFixed(3));
 const points=pins.map(({x,y})=>[Math.round(x/12)*20,Math.round(y/12)*20]);
 const coordinate=(x,y)=>{
   const index=pins.findIndex(pin=>pin.x===x&&pin.y===y);
   return index<0?[scale(x),scale(y)]:points[index];
 };
 const path=segments.map(([x,y,a,b])=>`M ${coordinate(x,y).join(' ')} L ${coordinate(a,b).join(' ')}`).join(' ');
 for(const entry of capacitors){
   const id='autocad:'+entry.id;
   const branchRatings=Object.fromEntries(entry.deltaBranches.map(({terminals,capacitance})=>[
     terminals.map(id=>pins.find(pin=>pin.id===id).localNumber).join('–')+' capacitance',capacitance
   ]));
   sourceParts[id]={
     source:'AdigunAiAutoCad',revision:autoCadRevision,discipline:'Electrical',
     category:'Power Factor Correction',family:'Three-phase capacitors',manufacturer:'ETI',model:entry.model,
     orderCode:entry.manufacturerPartNumber,short:entry.manufacturerPartNumber,prefix:'C',pins:pins.map(pin=>pin.localNumber),terminals:pins,
     schematic:'capacitor.eti.lpc.delta.v1',fields:entry.instanceProperties,modelId:'eti-delta-capacitor',
     acCapacitorBranches:entry.deltaBranches.map(({terminals,capacitance})=>({
       pins:terminals.map(id=>pins.findIndex(pin=>pin.id===id)),farads:capacitance.value*1e-6,
       label:terminals.map(id=>pins.find(pin=>pin.id===id).localNumber).join('–')
     })),
     specifications:{...entry.specifications,...branchRatings,'Discharge resistors':{value:entry.dischargeResistors}},
     evidence:entry.sources,circles:circles.map(([x,y,r])=>[...coordinate(x,y),scale(r)]),
     labels:points.map(([x,y],index)=>[pins[index].localNumber,x,y+Math.sign(y)*11]),
     previewBounds:'-105 -100 210 205',
     documentation:'AC analysis uses the catalog capacitance of each delta branch. Discharge resistor values are unpublished and excluded. Case earth remains separate.'
   };
   parts[id]=['ETI '+entry.model+' · '+entry.manufacturerPartNumber,entry.manufacturerPartNumber,path,points];
 }
}
for(const {artwork,devices} of [...legacySurge1, ...modularSurge1, ...overheadSurge1, ...overheadSurge2, ...overheadSurge3]){
 const {pins,segments,circles}=artwork;
 const factor=pins.length===2?120/Math.abs(pins[1].y-pins[0].y):5/3;
 const scale=value=>Number((value*factor).toFixed(3));
 const points=pins.map(({x,y})=>[Math.round(scale(x)/20)*20,Math.round(scale(y)/20)*20]);
 const coordinate=(x,y)=>{
   const index=pins.findIndex(pin=>pin.x===x&&pin.y===y);
   return index<0?[scale(x),scale(y)]:points[index];
 };
 const drawSurgePath=lines=>lines.map(([x,y,a,b])=>`M ${coordinate(x,y).join(' ')} L ${coordinate(a,b).join(' ')}`).join(' ');
 const path=drawSurgePath(segments);
 const wiring=artwork.wiring.map(group=>group.map(id=>pins.findIndex(pin=>pin.id===id)));
 const alarmPins=['alarm-11','alarm-12','alarm-14'].map(id=>pins.findIndex(pin=>pin.id===id));
 const remote=alarmPins.every(index=>index>=0);
 const alarmLeads=remote?alarmPins.map(index=>{
   const {x,y}=pins[index];
   const lead=segments.find(([startX,startY,endX,endY])=>
     startY===y&&endY===y&&startX!==endX&&(startX===x||endX===x));
   return lead?.[0]===x?[lead[2],lead[3],lead[0],lead[1]]:lead;
 }):[];
 const [common,nc,no]=alarmLeads;
 const alarmBlade=common?segments.findIndex(([x,y,a,b])=>x===common[0]&&y===common[1]&&a<common[2]&&b!==y):-1;
 const switchingPaths=alarmBlade>=0&&nc&&no?[nc,no].map(lead=>drawSurgePath(
   segments.map((segment,index)=>index===alarmBlade?[common[0],common[1],lead[0],lead[1]]:segment))):undefined;
 const extent=Math.max(60,...points.flat().map(Math.abs))+18;
 for(const entry of devices){
   const id='autocad:'+entry.id;
   const configuration=entry.specifications.protectionConfiguration.value;
   const continuousAcVoltage=entry.specifications.continuousAcVoltage.value;
   const pair=[pins.findIndex(pin=>['power-l','power-l-n'].includes(pin.id)),pins.findIndex(pin=>pin.id==='pe')];
   const ratedPair=['L–PE','1+0'].includes(configuration)&&pair.every(index=>index>=0)&&Number.isFinite(continuousAcVoltage)?pair:null;
   sourceParts[id]={
     source:'AdigunAiAutoCad',revision:autoCadRevision,discipline:'Electrical',
     category:'Protection Devices',family:'Surge protective devices',manufacturer:'ETI',model:entry.model,
     orderCode:entry.manufacturerPartNumber,short:entry.manufacturerPartNumber,prefix:entry.referencePrefix,pins:pins.map(pin=>pin.localNumber),terminals:pins,
     schematic:artwork.symbol,numberingNote:artwork.note,wiring,
     surgeDevice:{ratedPair,continuousAcVoltage},
     ...(remote?{modelId:'manual-surge-alarm',switchingSequence:[[[alarmPins[0],alarmPins[1]]],[[alarmPins[0],alarmPins[2]]]],switchingPaths}:{}),
     fields:remote?{...entry.instanceProperties,switchingStep:{type:'choice',default:'1',label:'Remote alarm',
       choices:{'1':'Normal','2':'Fault'}}}:entry.instanceProperties,
     specifications:entry.specifications,evidence:entry.sources,
     documentation:entry.note+' Steady-state analysis leaves the surge path open.'+
       (remote?' The remote alarm follows the selected state.':'')+
       (ratedPair?' AC analysis compares terminal RMS voltage with the continuous rating.':'')+
       ' Surge clamping is excluded.',
     circles:circles.map(([x,y,r])=>[...coordinate(x,y),scale(r)]),
     labels:points.map(([x,y],index)=>[pins[index].localNumber,x,y+(y<0?-9:12)]),
     previewBounds:`${-extent} ${-extent} ${2*extent} ${2*extent}`
   };
   parts[id]=['ETI '+entry.model+' · '+entry.manufacturerPartNumber,entry.manufacturerPartNumber,path,points];
 }
}
const coilSwitchCatalogs=[
 ['Industrial motor contactors',[...industrialMotorContactor1, ...industrialMotorContactor2, ...industrialMotorContactor3, ...industrialMotorContactor4]],
 ['Modular contactors',[...modularContactor1, ...modularContactor2, ...modularContactor3, ...modularContactor4]],
 ['Modular step relays',[...modularStepRelay1, ...modularStepRelay2]],
];
function contactorPositions({pins,paths}){
 const segments=paths[0],contacts=[];
 const upperPins=pins.filter(pin=>pin.electricalType!=='coil'&&pin.y<0);
 for(const upper of upperPins){
   const lower=pins.find(pin=>pin.x===upper.x&&pin.y>0&&pin.electricalType!=='coil');
   if(!lower)return;
   const lead=segments.find(([x,y,a])=>x===upper.x&&y===upper.y&&a===x);
   const returnLead=segments.find(([x,y,a,b])=>x===lower.x&&a===x&&b===lower.y&&y<b);
   if(!lead||!returnLead)return;
   const blade=segments.findIndex(([x,y,a,b])=>x===lower.x&&y===returnLead[1]&&a!==x&&b<y);
   if(blade<0)return;
   const [, ,tipX,tipY]=segments[blade];
   const normallyClosed=segments.some(([x,y,a,b])=>x===lead[2]&&y===lead[3]&&a===tipX&&b===tipY);
   const operated=normallyClosed?[lower.x,returnLead[1],tipX-12,tipY+4]:
     [lower.x,returnLead[1],lead[2],lead[3]];
   contacts.push({pins:[upper.id,lower.id],normallyClosed,blade,operated});
 }
 if(contacts.length*2!==pins.filter(pin=>pin.electricalType!=='coil').length)return;
 const replacements=new Map(contacts.map(contact=>[contact.blade,contact.operated]));
 return {
   sequence:[true,false].map(state=>contacts.filter(contact=>contact.normallyClosed===state).map(contact=>contact.pins)),
   operated:segments.map((segment,index)=>replacements.get(index)??segment)
 };
}
for(const [family,variants] of coilSwitchCatalogs)for(const {artwork,devices} of variants){
 const {pins,paths,circles,groups}=artwork;
 const inferred=!artwork.sequence&&family!=='Modular step relays'?contactorPositions(artwork):undefined;
 const sequence=artwork.sequence??inferred?.sequence;
 const scale=value=>Number((value*5/3).toFixed(3));
 const points=pins.map(({x,y})=>[Math.round(x/12)*20,Math.round(y/12)*20]);
 const coordinate=(x,y)=>{
   const index=pins.findIndex(pin=>pin.x===x&&pin.y===y);
   return index<0?[scale(x),scale(y)]:points[index];
 };
 const switchingPaths=(inferred?[paths[0],inferred.operated]:paths).map(segments=>segments.map(([x,y,a,b])=>`M ${coordinate(x,y).join(' ')} L ${coordinate(a,b).join(' ')}`).join(' '));
 const terminalIndex=id=>pins.findIndex(pin=>pin.id===id);
 const wiring=groups.map(group=>group.map(terminalIndex));
 const switchingSequence=sequence?.map(step=>step.map(group=>group.map(terminalIndex)));
 const extent=Math.max(60,...points.flat().map(Math.abs))+18;
 for(const entry of devices){
   const id='autocad:'+entry.id;
   sourceParts[id]={
     source:'AdigunAiAutoCad',revision:autoCadRevision,discipline:'Electrical',
     category:family==='Modular step relays'?'Relays':'Contactors & Starters',family,
     manufacturer:entry.manufacturer,model:entry.model,orderCode:entry.manufacturerPartNumber,short:entry.manufacturerPartNumber,prefix:entry.referencePrefix,
     pins:pins.map(pin=>pin.localNumber),terminals:pins,schematic:artwork.symbol,numberingNote:artwork.numberingNote,
     wiring,switchingSequence,switchingPaths:sequence?switchingPaths:undefined,
     fields:inferred?{...entry.instanceProperties,switchingStep:{type:'choice',default:'1',label:'Coil position',
       choices:{'1':'De-energized','2':'Energized'}}}:entry.instanceProperties,
     specifications:entry.specifications,evidence:entry.sources,
     documentation:inferred?'The selected coil position controls ideal contact continuity. Coil current and automatic operation are excluded.':entry.note,
     circles:circles.map(([x,y,r])=>[...coordinate(x,y),scale(r)]),
     labels:points.map(([x,y],index)=>[pins[index].manufacturerMarking??pins[index].localNumber,x,y+(y<0?-9:12)]),
     previewBounds:`${-extent} ${-extent} ${2*extent} ${2*extent}`
   };
   parts[id]=[entry.manufacturer+' '+entry.model+' · '+entry.manufacturerPartNumber,entry.manufacturerPartNumber,switchingPaths[0],points];
 }
}
const panelControlFamilies={
 pushbutton:['Switches & Pushbuttons','Pushbuttons'],
 lamp:['Measuring & Indication','Pilot lights'],
 'rectifier-diode':['Semiconductors','Rectifier diodes'],
 'solenoid-coil':['Industrial Loads & Actuators','Solenoid coils']
};
const spsPushbuttons=[{"partNumber":"XB5AA31","source":{"title":"Schneider Electric XB5AA31 product data sheet","url":"https://iportal.se.com/Contents/docs/SQD-XB5AA31_DATA%20SHEET.PDF"},"normallyClosed":false,"simulationLimitations":"The source identifies a green flush spring-return pushbutton with one normally-open contact at terminals 13–14. The editor's binary manual input simulates only the contact state; spring mechanics, bounce, electrical ratings and life are not simulated."},{"partNumber":"XB5AA42","source":{"title":"Schneider Electric Harmony XB5AA42 product data","url":"https://shop.se.com/pro/us/en/product/push-button-harmony-xb5-plastic-flush-red-22mm-spring-return-unmarked-1nc/"},"normallyClosed":true,"simulationLimitations":"The source identifies a red flush spring-return pushbutton with one normally-closed contact at terminals 21–22. The editor's binary manual input simulates only the contact state; spring mechanics, bounce, electrical ratings and life are not simulated."}];
for(const entry of panelControls){
 const [category,family]=panelControlFamilies[entry.family];
 const {pins,geometry}=entry.symbol;
 const points=pins.map(({x,y})=>[Math.sign(x)*60,y]);
 const circles=[];
 const pushbutton=spsPushbuttons.find(profile=>profile.partNumber===entry.manufacturerPartNumber);
 const rectifier=entry.id==='vishay-1n4007-e3-54'?sourceParts['simulator:diode.rectifier-1n4007']:undefined;
 const festoCoil=entry.id==='festo-4527';
 const harmonyPilot=entry.id==='schneider-electric-xb5avb3';
 let path;
 if(entry.family==='pushbutton'){
   path='M -60 0 H -12 M 12 0 H 60 M -8 -31 H 8 V -26 H -8 Z';
   circles.push([-10,0,2.5],[10,0,2.5]);
 }else if(entry.family==='lamp'){
   path='M -60 0 H -13 M 13 0 H 60 M -8 -8 L 8 8 M 8 -8 L -8 8';
   circles.push([0,0,13]);
 }else{
   const coordinate=(x,y)=>{
     const index=pins.findIndex(pin=>pin.x===x&&pin.y===y);
     return index<0?[x,y]:points[index];
   };
   path=geometry.map(({kind,x,y,x2,y2})=>{
     const [a,b]=coordinate(x,y),[c,d]=coordinate(x2,y2);
     return kind==='rect'?`M ${a} ${b} H ${c} V ${d} H ${a} Z`:`M ${a} ${b} L ${c} ${d}`;
   }).join(' ');
 }
 const id='autocad:'+entry.id;
 sourceParts[id]={
   source:'AdigunAiAutoCad',revision:autoCadRevision,discipline:'Electrical',category,family,
   manufacturer:entry.manufacturer,model:entry.model,orderCode:entry.manufacturerPartNumber,short:entry.manufacturerPartNumber,prefix:entry.referencePrefix,
   pins:pins.map(pin=>pin.localNumber),terminals:pins,schematic:entry.symbol.id,fields:entry.instanceProperties,
   specifications:entry.specifications,evidence:entry.sources,circles,
   labels:points.map(([x,y],index)=>[pins[index].localNumber,x,y-8]),previewBounds:'-72 -46 144 100',
   documentation:harmonyPilot?'Ideal green indication within the published AC or DC supply range. LED current and brightness are excluded.':
     festoCoil?'Steady-state DC winding current uses equivalent resistance derived from the rated DC voltage and power. Protective earth is separate. AC pickup, winding transients, and valve motion are excluded.':
     pushbutton?.simulationLimitations??rectifier?.documentation??entry.electricalFunctions.simulationNote,
   ...(festoCoil?{modelId:'festo-4527-dc-winding',
     windingResistanceOhm:entry.specifications.ratedSupplyVoltageDC.value**2/entry.specifications.dcWindingPower.value}:{}),
   ...(rectifier?{modelId:rectifier.modelId,fields:{...entry.instanceProperties,...rectifier.fields}}:{}),
   ...(harmonyPilot?{modelId:'indicator-lamp-v1',indicatorTerminals:['x1','x2'],
     indicatorSupply:{dc:{minimumVoltageV:19.2,maximumVoltageV:30},ac:{minimumVoltageV:21.6,maximumVoltageV:26.4},frequencies:[50,60]},
     fields:{...entry.instanceProperties,color:{type:'string',default:'#22c55e',label:'Indicator color'},
       terminalLabel1:{type:'string',default:'X1',maximumLength:8},terminalLabel2:{type:'string',default:'X2',maximumLength:8}}}:{}),
   ...(pushbutton?{
     modelId:'ideal-terminal-block',normallyClosed:pushbutton.normallyClosed,wiring:[[0,1]],
     knife:{open:'M -8 -2 L 8 -14 M 0 -24 V -16',closed:'M -8 -1 H 8 M 0 -2 V -24'},
     secondarySource:{name:'AdigunSPs',revision:'5c5426cc350900e8fae6dc468343de4f4e9b5781',source:pushbutton.source}
   }:{})
 };
 parts[id]=[entry.manufacturer+' '+entry.model+' · '+entry.manufacturerPartNumber,entry.manufacturerPartNumber,path,points];
}
const siemensPlcFamilies={
 'plc-cpu':'PLC CPUs','plc-digital-input':'Digital inputs','plc-digital-output':'Digital outputs',
 'plc-analog-input':'Analog inputs','plc-analog-output':'Analog outputs'
};
for(const entry of siemensPlcDevices){
 const {pins,height}=entry.symbol;
 const scale=value=>Math.round(value*10/7);
 const points=pins.map(({x,y})=>[Math.round(x/14)*20,Math.round(y/14)*20]);
 const bodyX=scale(entry.plc?100:90),bodyY=scale(entry.plc?height/2:140);
 const paths=[`M ${-bodyX} ${-bodyY} H ${bodyX} V ${bodyY} H ${-bodyX} Z`];
 const labels=[[entry.plc?.label??'SIMATIC S7-1200 · CPU 1212C DC/DC/DC',0,-bodyY+16]];
 points.forEach(([x,y],index)=>{
   const side=Math.sign(x),edge=side*bodyX;
   paths.push(`M ${x} ${y} H ${edge}`);
   labels.push([pins[index].localNumber+' '+pins[index].name,edge-side*6,y+3,side<0?'start':'end']);
 });
 const id='autocad:'+entry.id;
 const width=Math.max(...points.map(([x])=>Math.abs(x)))+18;
 const dcCpu=entry.family==='plc-cpu'&&pins.some(pin=>pin.name==='L+ / 24 V DC')&&pins.some(pin=>pin.name==='M / 24 V DC');
 const sm1221=/^6ES7221-1B[FH]32-0XB0$/i.test(entry.manufacturerPartNumber);
 const sm1222=/^6ES7222-1(?:HF|BH)32-0XB0$/i.test(entry.manufacturerPartNumber);
 const digitalInputs=pins.filter(pin=>pin.name.startsWith('DI '));
 const outputPins=sm1222||dcCpu?Object.fromEntries(pins.filter(pin=>pin.name.startsWith('DQ ')).map(pin=>[pin.name.slice(3),pin.id])):{};
 const relayCommons=pins.filter(pin=>/^[12]L$/.test(pin.name));
 sourceParts[id]={
   source:'AdigunAiAutoCad',revision:autoCadRevision,discipline:'Electrical',category:'PLC & I/O',
   family:siemensPlcFamilies[entry.family],manufacturer:entry.manufacturer,model:entry.model,
   orderCode:entry.manufacturerPartNumber,short:entry.manufacturerPartNumber,prefix:entry.referencePrefix,pins:pins.map(pin=>pin.localNumber),terminals:pins,
   schematic:entry.symbol.id,numberingNote:entry.symbol.numberingNote,fields:sm1221||sm1222||dcCpu?{
     ...entry.instanceProperties,
     ...(sm1221||sm1222?{backplaneCpu:{type:'string',default:'',label:'Backplane CPU'}}:{}),
     ...Object.fromEntries(Object.keys(outputPins).map(channel=>['force'+channel,{
       type:'choice',default:'false',label:'Force DQ '+channel,choices:{false:'Off',true:'On'}
     }]))
   }:entry.instanceProperties,
   ...(sm1222?{
     modelId:'simatic-s7-1200-sm1222-output',
     outputModule:{
       classicBackplane:true,outputPins,
       supplyPositive:'x10-1',supplyNegative:'x10-2',
       supplyVoltage:{minimumVoltageV:20.4,maximumVoltageV:28.8},
       commonPins:Object.fromEntries(Object.entries(outputPins).flatMap(([channel,id])=>{
         const common=relayCommons.find(pin=>pin.id.split('-')[0]===id.split('-')[0]);
         return common?[[channel,common.id]]:[];
       }))
     }
   }:{}),
   ...(sm1221?{
     modelId:'simatic-s7-1200-sm1221-input',
     inputModule:{
       classicBackplane:true,
       channels:{inputPins:Object.fromEntries(digitalInputs.map(pin=>[pin.name.slice(3),pin.id]))},
       inputSignalVoltage:{minimumVoltageV:15,maximumVoltageV:30},
       inputGroups:pins.filter(pin=>/^[1-4]M$/.test(pin.name)).map(pin=>({
         common:pin.id,inputs:digitalInputs.filter(input=>input.id.split('-')[0]===pin.id.split('-')[0]).map(input=>input.id)
       }))
     }
   }:{}),
   ...(dcCpu?{
     modelId:'simatic-s7-1200-dc-cpu',
     controllerSupply:{minimumVoltageV:20.4,maximumVoltageV:28.8},
     onboardAnalogInputs:{
       pins:Object.fromEntries(pins.filter(pin=>/^AI [01]$/.test(pin.name)).map(pin=>[pin.name,pin.id])),
       common:pins.find(pin=>pin.name==='2M').id,
       minimumVoltageV:0,maximumVoltageV:10,fullScaleCount:27648
     },
     outputModule:{
       outputPins,
       supplyPositive:pins.find(pin=>pin.name==='3L+')?.id??relayCommons[0]?.id,
       supplyNegative:pins.find(pin=>pin.name==='3M')?.id,
       supplyVoltage:{minimumVoltageV:20.4,maximumVoltageV:28.8},
       commonPins:Object.fromEntries(Object.entries(outputPins).flatMap(([channel,id])=>{
         const common=relayCommons.findLast(pin=>Number(pin.id.split('-')[1])<Number(id.split('-')[1]));
         return common?[[channel,common.id]]:[];
       }))
     },
     plcChannels:{
       powerPositivePin:pins.find(pin=>pin.name==='L+ / 24 V DC').id,
       powerNegativePin:pins.find(pin=>pin.name==='M / 24 V DC').id,
       inputPins:Object.fromEntries(pins.filter(pin=>pin.name.startsWith('DI ')).map(pin=>[pin.name.slice(3),pin.id])),
       inputCommonPins:pins.filter(pin=>pin.name==='1M').map(pin=>pin.id),
       inputPolarity:'sink-source',inputSignalVoltage:{minimumVoltageV:15,maximumVoltageV:30}
     }
   }:{}),
   specifications:entry.specifications,evidence:entry.sources,labels,
   circles:points.map(([x,y])=>[x,y,3.5]),previewBounds:`${-width} ${-bodyY-10} ${2*width} ${2*bodyY+20}`,
   documentation:sm1222?'Manually forced outputs use the documented relay common or sourcing supply when the module and classic backplane CPU are powered. Ideal switching excludes PLC program execution and timing.':
     sm1221?'Reports steady-state DC inputs using the wired group common and a powered classic CPU 1212C or 1214C. Input current and filter timing are excluded.':
     dcCpu?'Reports DC supply, digital inputs and ideal onboard analog voltage readings. Manually forced outputs switch from the documented relay common or transistor field supply. PLC program execution, timing and sensor power are excluded.':
     'Manufacturer terminal map for wiring. This catalog model preserves each terminal as a distinct electrical endpoint.'
 };
 parts[id]=[entry.manufacturer+' '+entry.model+' · '+entry.manufacturerPartNumber,entry.manufacturerPartNumber,paths.join(' '),points];
}
const industrialFamilies={
 contactor:['Contactors & Starters','Contactors'],'motor-starter-reversing':['Contactors & Starters','Reversing starters'],
 'motor-overload-relay':['Protection Devices','Motor overload relays'],'motor-protection-breaker':['Protection Devices','Motor protection breakers'],
 'star-delta-timer':['Timers & Counters','Star-delta timers'],'motor-induction':['Motors','Induction motors'],
 'sensor-inductive-pnp':['Sensors','Inductive proximity sensors'],'sensor-pressure-analog':['Sensors','Pressure sensors'],
 'power-supply-ac-dc':['Power Supply','AC/DC power supplies']
};
for(const entry of industrialDevices){
 const [category,family]=industrialFamilies[entry.family];
 const {pins,width,height}=entry.symbol;
 const scale=4/3;
 const points=pins.map(({x,y})=>[Math.round(x/15)*20,Math.round(y/15)*20]);
 const leads=pins.map(({x,y},index)=>['path',{
   d:`M ${x} ${y} L ${points[index][0]/scale} ${points[index][1]/scale}`
 }]);
 const id='autocad:'+entry.id,extent=Math.max(width*scale/2,height*scale/2,...points.flat().map(Math.abs))+20;
 const starDelta=entry.id==='siemens-3rp2576-2nw30';
 const reversingStarter=entry.id==='siemens-3rm1201-1aa04';
 const sewMotor=entry.id==='sew-eurodrive-drn63ms4'||entry.id==='sew-eurodrive-drn132m4';
 const proximity=entry.id==='ifm-ifs204'?
   wiredProximityProfile('pin-1-lplus','pin-3-lminus','pin-4-output',3.24):null;
 sourceParts[id]={
   source:'AdigunAiAutoCad',revision:autoCadRevision,discipline:'Electrical',category,family,
   manufacturer:entry.manufacturer,model:entry.model,orderCode:entry.manufacturerPartNumber,short:entry.manufacturerPartNumber,prefix:entry.referencePrefix,
   pins:pins.map(pin=>pin.localNumber),terminals:pins,schematic:entry.symbol.id,numberingNote:entry.symbol.numberingNote,
   ...(starDelta?{modelId:'siemens-star-delta-timer',starDeltaTimer:{
     power:['supply-a1','supply-a2'],supply:{minimumVoltageV:12,maximumVoltageV:240},
     star:[2,3],delta:[2,4],changeoverSeconds:0.05
   }}:{}),
   ...(reversingStarter?{modelId:'siemens-3rm1-reversing-starter',reversingStarter:{
     controlSupply:{minimumVoltageV:19.2,maximumVoltageV:30},
     commandVoltage:{minimumVoltageV:15,maximumVoltageV:30},
     forward:[[0,3],[1,4],[2,5],[6,11]],reverse:[[0,5],[1,4],[2,3],[6,11]]
   }}:{}),
   fields:starDelta?{...entry.instanceProperties,delaySeconds:{type:'number',default:3,min:3,max:60,label:'Star delay (s)'}}:
     reversingStarter?{...entry.instanceProperties,
       restartPause:{type:'choice',default:'0.1',label:'Restart pause',choices:{'0.1':'100 ms (E02)','0.5':'500 ms (E01)'}},
       faultPresent:{type:'choice',default:'false',label:'Simulated fault',choices:{false:'Normal',true:'Fault'}}
     }:entry.instanceProperties,
   specifications:entry.specifications,evidence:entry.sources,
   transform:`scale(${scale})`,artwork:[...entry.artwork,...leads],
   previewBounds:`${-extent} ${-extent} ${2*extent} ${2*extent}`,
   documentation:starDelta?'Ideal timed star and delta contacts. Run starts the star phase; the delta contact closes after the set delay and a 50 ms open interval. Power loss resets the timing.':entry.electricalFunctions?.simulationNote,
   ...(reversingStarter?{documentation:'Wired IN1 and IN2 select the motor phase order. IN1 has startup priority; reversal waits for the selected restart pause. OUT indicates active switching, and a simulated fault changes the 95/96/98 contact. Protection dynamics and fault reset are outside this model.'}:{}),
   ...(sewMotor?{modelId:'sew-documented-induction-motor',
     documentation:'Checks star/delta links and phase sequence. Reports the documented nominal speed and current at the 400 V, 50 Hz nameplate connection. Torque, starting current and transients are outside this model.'}:{}),
   ...(proximity?{...proximity,fields:{...entry.instanceProperties,...proximity.fields}}:{})
 };
 parts[id]=[entry.manufacturer+' '+entry.model+' · '+entry.manufacturerPartNumber,entry.manufacturerPartNumber,'',points];
}
const g2Families={
 plc:'S7-1200 G2 PLC CPUs','digital-input-module':'G2 digital inputs','digital-output-module':'G2 digital outputs',
 'digital-io-module':'G2 digital I/O','analog-input-module':'G2 analog inputs',
 'analog-output-module':'G2 analog outputs','analog-io-module':'G2 analog I/O'
};
const g2OutputModuleIds=new Set(['siemensSM1222G2Relay16','siemensSM1222G2Transistor16','siemensSM1223G2DI8DQ8','siemensSM1223G2DI8Relay8',
 'siemensSB1222G2DQ8','siemensSB1223G2DI4DQ4','siemensSB1223G2DI4DQ4_5V']);
const g2VoltageInputIds=new Set(['siemensSB1231G2AI4','siemensSM1231G2AI8','siemensSB1233G2AI2AQ2','siemensSM1233G2AI4AQ4']);
const g2VoltageOutputIds=new Set(['siemensSB1232G2AQ4','siemensSM1232G2AQ8','siemensSB1233G2AI2AQ2','siemensSM1233G2AI4AQ4']);
for(const entry of [...siemensG2Controllers,...siemensG2Modules]){
 const layout=entry.terminalLayout??entry.terminals,sideCount=Math.ceil(layout.length/2),halfHeight=sideCount*10;
 const cpu=entry.kind==='plc';
 const digitalInputs=!cpu&&entry.channels?.inputs?.length>0;
 const digitalOutputs=g2OutputModuleIds.has(entry.id);
 const analogInputs=g2VoltageInputIds.has(entry.id);
 const temperatureType={siemensSB1231G2RTD2:'pt100',siemensSB1231G2TC4:'type-k'}[entry.id];
 const temperatureInputs=temperatureType?entry.channels.analogInputPins:{};
 const analogOutputs=g2VoltageOutputIds.has(entry.id)?entry.channels.analogOutputPins:{};
 const hasAnalogOutputs=Object.keys(analogOutputs).length>0;
 const voltageChannels=analogInputs?Object.fromEntries(Object.entries(entry.channels.analogInputPins).map(([channel,pins],index)=>[
   channel,{...pins,rangeField:entry.id==='siemensSM1231G2AI8'?'rangePair'+(Math.floor(index/2)+1):'range'+channel}
 ])):{};
 const points=[],terminals=[],terminalArtwork=[];
 for(const [index,id] of layout.entries()){
   const left=index<sideCount,side=left?-1:1,slot=left?index:index-sideCount;
   const x=side*180,y=20*slot-20*Math.floor(sideCount/2);
   const connected=entry.terminals.includes(id);
   if(connected){
     points.push([x,y]);
     terminals.push({id,label:entry.terminalLabels?.[id]??id,name:entry.terminalNotes?.[id]??id});
     terminalArtwork.push(['path',{d:`M ${x} ${y} H ${side*150}`}]);
   }
   terminalArtwork.push(['text',{x:side*142,y:y+3,'text-anchor':left?'start':'end','font-size':10,fill:'currentColor',stroke:'none'},
     (entry.terminalLabels?.[id]??id)+(connected?'':' · unassigned')]);
 }
 const key='sps:'+entry.id;
 const glyph=entry.artwork.map(([tag,attrs,label])=>[tag,{...attrs,transform:`translate(-48 ${-halfHeight-58})`},label]);
 const commonPairs=[
   entry.channels?.relayCommonPins,
   entry.channels?.inputPolarity==='sink-source'?entry.channels.inputCommonPins:null,
   ...(entry.inputGroups??[]).flatMap(({common,commonAliases=[]})=>commonAliases.map(alias=>[common,alias])),
   ...(entry.relayOutputGroups??[]).map(group=>group.commonPins),
   ...(entry.sensorPairs??[])
 ];
 const wiring=commonPairs.filter(pair=>pair?.length>=2).map(([first,second])=>
   [first,second].map(id=>terminals.findIndex(pin=>pin.id===id)));
 if(wiring.some(group=>group.includes(-1)))throw Error('Unknown G2 common terminal: '+entry.id);
 const splitSupply=entry.id==='siemensSM1222G2Transistor16';
 const pushPull=entry.pushPullOutputSupply;
 const supplyPositive=pushPull?.positive??entry.channels?.powerPositivePin??'X11-1';
 const supplyNegative=pushPull?.negative??entry.channels?.powerNegativePin??'X11-2';
 const outputPins=entry.channels?.outputPins;
 const cpuOutputSupply=entry.channels?.outputSupplyPin??entry.channels?.relayCommonPins?.[0];
 const cpuOutputs=cpu&&cpuOutputSupply&&Object.keys(outputPins??{}).length>0;
 sourceParts[key]={
   source:'AdigunSPs',revision:'5c5426cc350900e8fae6dc468343de4f4e9b5781',discipline:'Electrical',
   category:'PLC & I/O',family:g2Families[entry.kind],manufacturer:entry.manufacturer,
   model:entry.name,orderCode:entry.partNumber,short:entry.partNumber,prefix:entry.prefix,pins:terminals.map(pin=>pin.label),terminals,wiring,
   ...(cpu?{modelId:'sps-siemens-g2-cpu',plcChannels:entry.channels,controllerSupply:entry.controllerSupply}:{}),
   ...(cpuOutputs?{outputModule:{
     outputPins,supplyPositive:cpuOutputSupply,supplyNegative:entry.channels.outputReturnPin,
     supplyVoltage:{minimumVoltageV:20.4,maximumVoltageV:28.8}
   }}:{}),
   ...(digitalInputs?{modelId:'sps-siemens-g2-digital-input',inputModule:entry}:{}),
   ...(temperatureType?{modelId:'sps-siemens-g2-temperature-input',thermalModule:{
     type:temperatureType,channels:temperatureInputs,backplaneCpuTypes:entry.backplaneCpuTypes
   }}:{}),
   ...(analogInputs||hasAnalogOutputs?{modelId:'sps-siemens-g2-analog-voltage-io',analogModule:{
     channels:voltageChannels,outputs:analogOutputs,fieldSupply:entry.fieldSupply,backplaneCpuTypes:entry.backplaneCpuTypes,
     powerPositive:entry.channels.powerPositivePin,powerNegative:entry.channels.powerNegativePin
   }}:{}),
   ...(digitalOutputs?{
     modelId:'sps-siemens-g2-digital-io',
     outputModule:{backplaneCpuTypes:entry.backplaneCpuTypes,outputPins,supplyPositive,supplyNegative,pushPull:Boolean(pushPull),
       supplyVoltage:entry.fieldSupply??{minimumVoltageV:20.4,maximumVoltageV:28.8},
       commonPins:Object.fromEntries(Object.entries(outputPins).map(([channel,pin])=>[
         channel,entry.relayOutputGroups?.find(group=>group.outputs.includes(pin))?.commonPins[0]??
           (splitSupply?pin.split('-')[0]+'-1':supplyPositive)
       ])),
       ...(splitSupply?{supplyPins:Object.fromEntries(Object.entries(outputPins).map(([channel,pin])=>{
         const connector=pin.split('-')[0];
         return [channel,[connector+'-1',connector+'-2']];
       }))}:{})
     }
   }:{}),
   artwork:[['rect',{x:-150,y:-halfHeight-62,width:300,height:halfHeight*2+82,rx:5}],...glyph,...terminalArtwork],
   fields:{marking:{type:'string',default:'',maximumLength:40},...(digitalInputs||digitalOutputs||analogInputs||hasAnalogOutputs||temperatureType?{
     backplaneCpu:{type:'string',default:'',label:'Backplane CPU'},
     ...(entry.selectableInputCommon?{inputCommonRail:{type:'choice',default:'negative',label:'Input common rail',
       choices:{negative:'Negative',positive:'Positive'}}}:{})
   }:{}),...(digitalOutputs||cpuOutputs?Object.fromEntries(Object.keys(outputPins).map(channel=>[
     'force'+channel,{type:'choice',default:'false',label:'Force '+channel,choices:{false:'Off',true:'On'}}
   ])):{}),...Object.fromEntries([...new Set(Object.values(voltageChannels).map(channel=>channel.rangeField))].map(field=>[
     field,{type:'choice',default:'10',label:field.startsWith('rangePair')?'Input pair '+field.slice(9)+' range':field.slice(5)+' range',
       choices:{'10':'±10 V','5':'±5 V','2.5':'±2.5 V','0-20mA':'0–20 mA','4-20mA':'4–20 mA'}}
   ])),...Object.fromEntries(Object.keys(analogOutputs).flatMap(channel=>[
     ['mode'+channel,{type:'choice',default:'voltage',label:channel+' output range',
       choices:{voltage:'±10 V','0-20mA':'0–20 mA','4-20mA':'4–20 mA'}}],
     ['voltage'+channel,{type:'number',default:0,min:-10,max:10,label:channel+' command (V)'}],
     ['current'+channel,{type:'number',default:4,min:0,max:20,label:channel+' command (mA)'}]
   ])),...Object.fromEntries(Object.keys(temperatureInputs).map(channel=>[
     'enabled'+channel,{type:'choice',default:'true',label:channel+' temperature input',choices:{true:'Enabled',false:'Disabled'}}
   ])),...(temperatureType==='type-k'?{coldJunctionC:{type:'number',default:0,min:0,max:60,label:'Cold junction (°C)'}}:{})},
   specifications:entry.terminalNotes,evidence:entry.source,
   documentation:cpu?'Run shows CPU power, wired digital inputs, and manually forced outputs. Output switches are ideal and PLC program execution and timing are excluded.':
     digitalOutputs?'Run reads wired inputs where present and applies manually forced outputs with a powered compatible G2 CPU and the correct field supply. Push-pull channels drive the return rail when low. Output timing and PLC program execution are excluded.':
     analogInputs||hasAnalogOutputs?'Run models differential inputs and commanded outputs in voltage or current mode where fitted. Current inputs use a nominal 280 Ω shunt. Outputs are ideal sources, with load compliance and input filtering excluded.':
     temperatureType==='pt100'?'Reads nominal Pt100 temperatures from a complete sense and excitation circuit on a powered G2 CPU. Ideal wires have zero lead resistance.':
     temperatureType==='type-k'?'Reads Type K temperature from the wired millivolt signal and the configured cold-junction temperature on a powered G2 CPU.':
     digitalInputs?'Run reads wired digital inputs when the selected compatible backplane CPU is powered. Output and analog simulation are pending.':
     'Verified schematic and terminal map. Backplane and channel simulation are pending.',
   previewBounds:`-195 ${-halfHeight-72} 390 ${halfHeight*2+102}`
 };
 parts[key]=[entry.name,entry.partNumber,'',points];
}
// AdigunSPs electrical.js and electrical-ui.js · preset DC supplies.
for(const voltage of [5,24]){
 const id='sps:supply'+voltage+'vdc',name=voltage+' V DC supply';
 const terminals=[{id:'+',label:'+',kind:'power',direction:'output'},{id:'−',label:'−',kind:'power',direction:'output'}];
 sourceParts[id]={
   source:'AdigunSPs',revision:'5c5426cc350900e8fae6dc468343de4f4e9b5781',discipline:'Electrical',
   category:'Power Supply',family:'DC supplies',model:name,short:voltage+' V DC',prefix:'PS',
   modelId:'sps-dc-supply',terminals,pins:terminals.map(pin=>pin.label),
   specifications:{'Nominal voltage':{value:voltage,unit:'V DC'}},
   circles:[[0,0,22]],labels:[['DC',0,5],['+',0,-11],['−',0,17]],previewBounds:'-66 -34 132 68'
 };
 parts[id]=[name,voltage+'V','M -60 0 H -22 M 22 0 H 60',[[-60,0],[60,0]]];
}
for(const threePhase of [false,true]){
 const id=threePhase?'sps:supply3phase':'sps:singlePhaseSupply';
 const name=threePhase?'Three-phase AC supply (educational)':'Single-phase AC supply · L/N/PE';
 const pins=threePhase?['L1','L2','L3','PE']:['L','N','PE'];
 const points=threePhase?[[-40,-60],[0,-60],[40,-60],[0,60]]:[[-60,0],[60,0],[0,60]];
 const voltageV=threePhase?400:230;
 const leads=threePhase?'M -40 -60 V -35 L -13 -18 M 0 -60 V -22 M 40 -60 V -35 L 13 -18':'M -60 0 H -22 M 22 0 H 60';
 sourceParts[id]={
   source:'AdigunSPs',revision:'5c5426cc350900e8fae6dc468343de4f4e9b5781',discipline:'Electrical',
   category:'Power Supply',family:'AC supplies',model:name,short:voltageV+' V AC',prefix:'G',
   modelId:threePhase?'three-phase-source-v1':'control-supply-v1',pins,
   terminals:pins.map(id=>({id,label:id,kind:id==='PE'?'protective-earth':'power',direction:id==='PE'?'bidirectional':'output'})),
   fields:{voltageV:{type:'number',default:voltageV,label:'Nominal voltage (V)'},frequencyHz:{type:'number',default:50,label:'Frequency (Hz)'}},
   specifications:{'Nominal voltage':{value:voltageV,unit:'V AC'}},
   circles:[[0,0,22]],labels:[[threePhase?'3~':'1~',0,-1],['AC',0,13],...points.map(([x,y],i)=>[pins[i],x,y-7])],
   previewBounds:'-72 -75 144 145',documentation:'Ideal educational AC source. Protective earth remains a separate terminal.'
 };
 parts[id]=[name,voltageV+' V AC',leads+' M 0 22 V 60',points];
}
for(const entry of hmiPanels){
 const id='sps:'+entry.id;
 const points=entry.terminals.map((_,index)=>index===2?[0,60]:[index?60:-60,0]);
 const ground=points.length===3?' M 0 22 V 60':'';
 const panelPath='M -60 0 H -40 M 40 0 H 60 M -40 -22 H 40 V 22 H -40 Z M -32 -15 H 32 V 15 H -32 Z';
 const terminals=entry.terminals.map((id,index)=>({id,label:id,name:entry.terminalNotes[id],
   kind:index===2?'functional-earth':'power',direction:'input'}));
 sourceParts[id]={
   source:'AdigunSPs',revision:'5c5426cc350900e8fae6dc468343de4f4e9b5781',discipline:'Electrical',
   category:'PLC & I/O',family:entry.manufacturer==='Siemens'?'SIMATIC Unified Basic HMI':'Harmony ST6 HMI',
   manufacturer:entry.manufacturer,model:entry.panelModel,short:entry.panelModel,prefix:entry.prefix,
   modelId:'sps-hmi-power',loadSupply:entry.loadSupply,pins:entry.terminals,terminals,
   fields:{marking:{type:'string',default:'',maximumLength:40}},
   specifications:{'Order code':entry.partNumber,...entry.terminalNotes,'Rated supply':{value:entry.ratedVoltageV,unit:'V DC'},
     'Minimum supply':{value:entry.loadSupply.minimumVoltageV,unit:'V DC'},
     'Maximum supply':{value:entry.loadSupply.maximumVoltageV,unit:'V DC'}},
   evidence:[entry.source,...(entry.sources??[])],documentation:entry.simulationLimitations,
   labels:[[entry.panelModel,0,4],...points.map(([x,y],index)=>[entry.terminals[index],x,y-8])],
   previewBounds:'-76 -44 152 116'
 };
 parts[id]=[entry.name,entry.partNumber,panelPath+ground,points];
}
export function backplaneCpuCandidates(doc,module){
 const definition=sourceParts[module.type];
 if((definition?.inputModule??definition?.outputModule)?.classicBackplane){
   return doc.parts.filter(part=>sourceParts[part.type]?.modelId==='simatic-s7-1200-dc-cpu'&&
     /^autocad:siemens-6es721[24]-/.test(part.type));
 }
 const compatible=(definition?.inputModule??definition?.outputModule??definition?.analogModule??definition?.thermalModule)?.backplaneCpuTypes??[];
 return doc.parts.filter(part=>part.type.startsWith('sps:')&&compatible.includes(part.type.slice(4)));
}
export function resolveBackplaneCpu(doc,module){
 const value=String(module.properties?.backplaneCpu??'').trim();
 if(!value)return undefined;
 const candidates=backplaneCpuCandidates(doc,module);
 if(value.startsWith('id:'))return candidates.find(part=>part.id===value.slice(3));
 const matches=doc.parts.filter(part=>part.designator===value);
 return matches.length===1&&candidates.includes(matches[0])?matches[0]:undefined;
}
{
 const key='autocad:siemens-sitop-psu100c-6ep1332-5ba00',part=sourceParts[key];
 // Add the second 0 V screw from AdigunSPs without changing the five existing pin indices.
 const profile={"name":"Siemens SITOP PSU100C · 24 V / 2.5 A","category":"Power supplies","prefix":"PS","terminals":["L","N","PE","+","−A","−B"],"terminalLabels":{"−A":"−","−B":"−"},"kind":"power-converter","manufacturer":"Siemens","partNumber":"6EP1332-5BA00","nominalVoltageV":24,"ratedVoltageV":24,"ratedCurrentA":2.5,"source":{"title":"SITOP PSU100C Operating Instructions","url":"https://support.industry.siemens.com/cs/attachments/65647808/PSU100C_Handbuch_englisch_en-US.pdf"},"terminalNotes":{"L":"AC line","N":"AC neutral","PE":"Protective earth","+":"24 V DC positive output","−A":"0 V DC output terminal (first of two)","−B":"0 V DC output terminal (second of two)"},"simulationLimitations":"Educational ideal converter: the 24 V DC output is enabled by wired single-phase line/neutral paths. AC waveform, regulation, overload/current limiting, startup behavior, isolation, protection and device faults are not simulated."};
 part.terminals=[...part.terminals,{id:'output-negative-2',localNumber:'−B',name:profile.terminalNotes['−B'],
   x:90,y:0,electricalType:'passive',connectionType:'screw terminal'}];
 part.pins=[...part.pins,'−B'];
 parts[key][3]=[...parts[key][3],[120,0]];
 part.artwork=[...part.artwork,['path',{d:'M 55 0 H 90'}],['circle',{cx:90,cy:0,r:2.6}],
   ['text',{x:95,y:2,'font-size':6,fill:'currentColor','text-anchor':'start'},'−B']];
 part.wiring=[[4,5]];
 part.modelId='sps-sitop-converter';
 part.fields={...part.fields,nominalVoltageV:{type:'number',default:profile.nominalVoltageV,label:'Nominal output (V DC)'}};
 part.secondarySource={name:'AdigunSPs',revision:'5c5426cc350900e8fae6dc468343de4f4e9b5781',source:profile.source};
 part.specifications={...part.specifications,'SPs model':{value:'Ideal AC to DC conversion'},
   'Rated DC output current':{value:profile.ratedCurrentA,unit:'A'}};
 part.documentation=profile.simulationLimitations;
}
{
 const sensor=sourceParts['autocad:ifm-pn2070'];
 sensor.modelId='sps-pressure-scalar';
 sensor.secondarySource={name:'AdigunSPs',revision:'5c5426cc350900e8fae6dc468343de4f4e9b5781',source:{"title":"ifm PN2070 data sheet","url":"https://media.ifm.com/dam/10387d12-99eb-42a0-8cfe-db5fc607ec3d/Original/PN2070-02_DE-DE.pdf"}};
 sensor.fields={...sensor.fields,pressureBar:{type:'number',default:0,label:'Pressure (bar)'}};
 sensor.documentation='Ideal scalar pressure output on pin 2 relative to pin 3, with 18–30 V DC on pins 1 and 3. OUT1, IO-Link and analog electrical waveforms are outside this model.';
 const id='sps:analogSignalIndicator',name='Analog signal indicator · scalar';
 const pins=['SIG+','SIG−'];
 sourceParts[id]={
   source:'AdigunSPs',revision:'5c5426cc350900e8fae6dc468343de4f4e9b5781',discipline:'Electrical',
   category:'Measuring & Indication',family:'Analog indicators',model:name,short:'Scalar AI',prefix:'Y',
   modelId:'sps-scalar-indicator',pins,terminals:pins.map(id=>({id,label:id,kind:'signal',direction:'input'})),
   circles:[[10,0,16]],labels:[['AI',10,4],['SIG+',-60,-8],['SIG−',60,-8]],
   documentation:'Reads a powered scalar signal through the wired signal and return terminals.'
 };
 parts[id]=[name,'','M -60 0 H -6 M -18 -8 L -6 0 L -18 8 M 26 0 H 60',[[-60,0],[60,0]]];
}
// AdigunSPs electrical.js and electrical-ui.js · SIRIUS ACT contact modules.
const siriusContactModules=[{"id":"siemens3SU1400NCContact","name":"Siemens SIRIUS ACT 3SU1400-1AA10-1CA0 · 1 NC contact module","category":"Control devices","prefix":"S","terminals":["1","2"],"kind":"contact","normallyClosed":true,"manufacturer":"Siemens","partNumber":"3SU1400-1AA10-1CA0","source":{"title":"Siemens SIRIUS ACT 3SU1 system manual · 1NC contact module and terminal marks","url":"https://support.industry.siemens.com/cs/attachments/107542462/manual_SIRIUS_ACT_3SU1_en-US.pdf"},"terminalNotes":{"1":"Normally-closed contact terminal 1","2":"Normally-closed contact terminal 2"},"simulationLimitations":"The Siemens manual identifies this as a 1 NC contact module and shows terminal marks 1 and 2. The educational model simulates an ideal manually controlled contact path; actuator mechanics, ratings, switching dynamics, and safety performance are not simulated."},{"id":"siemens3SU1400NOContact","name":"Siemens SIRIUS ACT 3SU1400-1AA10-1BA0 · 1 NO contact module","category":"Control devices","prefix":"S","terminals":["3","4"],"kind":"contact","normallyClosed":false,"manufacturer":"Siemens","partNumber":"3SU1400-1AA10-1BA0","source":{"title":"Siemens SIRIUS ACT 3SU1 data sheet","url":"https://support.industry.siemens.com/teddatasheet/?caller=SIOS&format=pdf&language=en&mlfbs=3SU1400-1AA10-1BA0"},"terminalNotes":{"3":"Normally-open contact terminal 3","4":"Normally-open contact terminal 4"},"simulationLimitations":"Verified device identity and terminal marks. The normally-open path can be toggled as a manual simulation input; actuator mechanics and electrical ratings are not modeled."},{"id":"siemens3SU14001NO1NCContact","name":"Siemens SIRIUS ACT 3SU1400-1AA10-1FA0 · 1 NO + 1 NC contact module","category":"Control devices","prefix":"S","terminals":["1","2","3","4"],"terminalLayout":["1","3","2","4"],"kind":"contact","contactPairs":[{"terminals":["1","2"],"normallyClosed":true},{"terminals":["3","4"],"normallyClosed":false}],"manufacturer":"Siemens","partNumber":"3SU1400-1AA10-1FA0","source":{"title":"Siemens SIRIUS ACT contact module data sheet","url":"https://support.industry.siemens.com/teddatasheet/?caller=SIOS&format=pdf&language=en&mlfbs=3SU1400-1AA10-1FA0"},"terminalNotes":{"1":"Normally-closed contact terminal 1","2":"Normally-closed contact terminal 2","3":"Normally-open contact terminal 3","4":"Normally-open contact terminal 4"},"simulationLimitations":"The manufacturer identifies separate 1/2 NC and 3/4 NO contact paths. The educational model simulates ideal manually actuated paths; actuator mechanics, ratings, switching dynamics and safety performance are not simulated."}];
for(const entry of siriusContactModules){
 const id='sps:'+entry.id;
 const contacts=entry.contactPairs??[{terminals:entry.terminals,normallyClosed:entry.normallyClosed}];
 const points=[],labels=[];
 const switchingSequence=[[],[]],paths=[[],[]];
 contacts.forEach(({terminals,normallyClosed},index)=>{
   const y=contacts.length===1?0:index===0?-20:20;
   const [left,right]=terminals.map(pin=>entry.terminals.indexOf(pin));
   points[left]=[-60,y];points[right]=[60,y];
   labels.push([terminals[0],-60,y-8],[terminals[1],60,y-8],[normallyClosed?'NC':'NO',0,y-12]);
   for(const [step,path] of paths.entries()){
     const closed=normallyClosed===(step===0);
     if(closed)switchingSequence[step].push([left,right]);
     path.push(`M -60 ${y} H -23 M 23 ${y} H 60 M -23 ${y-9} V ${y+9} M 23 ${y-9} V ${y+9} M -23 ${y} L ${closed?23:15} ${closed?y:y-11}`);
     if(normallyClosed)path.push(`M -7 ${y+10} L 7 ${y-10}`);
   }
 });
 const switchingPaths=paths.map(path=>path.join(' '));
 sourceParts[id]={
   source:'AdigunSPs',revision:'5c5426cc350900e8fae6dc468343de4f4e9b5781',discipline:'Electrical',
   category:'Switches & Pushbuttons',family:'SIRIUS ACT contact modules',manufacturer:entry.manufacturer,
   model:entry.name,short:contacts.length===2?'1 NO + 1 NC':entry.normallyClosed?'1 NC':'1 NO',prefix:entry.prefix,
   pins:entry.terminals,terminals:entry.terminals.map(id=>({id,label:id,name:entry.terminalNotes[id]})),
   wiring:[],switchingSequence,switchingPaths,labels,
   fields:{switchingStep:{type:'choice',default:'1',label:'Contact actuation',choices:{1:'Released',2:'Actuated'}}},
   specifications:entry.terminalNotes,evidence:entry.source,documentation:entry.simulationLimitations,
   previewBounds:'-72 -45 144 90'
 };
 parts[id]=[entry.name,entry.partNumber,switchingPaths[0],points];
}
// AdigunSPs electrical.js and electrical-ui.js · Phoenix Contact terminal switches.
const phoenixTerminalSwitches=[{"id":"phoenixPT4HesiFuse","name":"Phoenix Contact PT 4-HESI (5X20) fuse terminal · 3211861","category":"Terminals and wiring","prefix":"FU","terminals":["1","2"],"kind":"manual-switch","initialClosed":true,"replaceAfterTrip":true,"manufacturer":"Phoenix Contact","partNumber":"3211861","ratedVoltageV":500,"ratedCurrentA":6.3,"source":{"title":"Phoenix Contact PT 4-HESI (5X20) data sheet","url":"https://www.phoenixcontact.com/en-us/products/fuse-terminal-block-pt-4-hesi-5x20-3211861?type=pdf","terminalMapSection":"Product properties and connection data · two connections and 5 × 20 mm fuse"},"simulationLimitations":"The two editor ports conduct through an ideal intact fuse. Manually blowing the fuse opens the circuit until replacement. The actual current rating depends on the installed fuse. Current-based tripping, breaking capacity, heating, and rating enforcement are outside the model."},{"id":"phoenixPT25KnifeDisconnect","name":"Phoenix Contact PT 2,5-MT OG knife-disconnect terminal · 3212316","category":"Terminals and wiring","prefix":"X","terminals":["1","2"],"kind":"manual-switch","initialClosed":true,"manufacturer":"Phoenix Contact","partNumber":"3212316","ratedVoltageV":400,"ratedCurrentA":20,"source":{"title":"Phoenix Contact PT 2,5-MT OG product data","url":"https://www.phoenixcontact.com/en-us/products/disconnect-terminal-block-pt-25-mt-og-3212316"},"terminalNotes":{"1":"Push-in conductor connection · editor port 1","2":"Push-in conductor connection · editor port 2"},"simulationLimitations":"The knife opens or closes ideal continuity between the two documented conductor connections. The editor port labels identify connection positions. Resistance, load-breaking capability, ratings enforcement, and DIN-rail fit are outside the model."}];
for(const entry of phoenixTerminalSwitches){
 const id='sps:'+entry.id,fuse=entry.replaceAfterTrip===true;
 const path=fuse?'M -60 0 H -22 M 22 0 H 60 M -22 -10 H 22 V 10 H -22 Z':
   'M -60 0 H -23 M 23 0 H 60 M -23 -9 V 9 M 23 -9 V 9';
 const knife=fuse?{closed:'M -17 5 L 17 -5',open:'M -17 5 L -7 -1 M 7 -5 L 17 -9'}:
   {closed:'M -23 0 H 23',open:'M -23 0 L 15 -11'};
 sourceParts[id]={
   source:'AdigunSPs',revision:'5c5426cc350900e8fae6dc468343de4f4e9b5781',discipline:'Electrical',
   category:'Terminal Blocks',family:fuse?'Fuse terminals':'Knife-disconnect terminals',
   manufacturer:entry.manufacturer,model:entry.name,orderCode:entry.partNumber,short:entry.partNumber,prefix:entry.prefix,
   modelId:'ideal-terminal-block',pins:entry.terminals,terminals:entry.terminals.map(id=>({id,label:id,name:entry.terminalNotes?.[id]??'Connection '+id})),
   knife,wiring:[[0,1]],fields:{knifePosition:{type:'choice',label:fuse?'Fuse state':'Knife position',
     default:'closed',choices:fuse?{closed:'Intact / replaced',open:'Blown'}:{closed:'Closed',open:'Open'}}},
   specifications:{'Rated voltage':{value:entry.ratedVoltageV,unit:'V'},'Rated current':{value:entry.ratedCurrentA,unit:'A'}},
   evidence:entry.source,documentation:entry.simulationLimitations,
   labels:[[entry.prefix,0,-18],['1',-60,-8],['2',60,-8]],previewBounds:'-70 -36 140 72'
 };
 parts[id]=[entry.name,entry.partNumber,path,[[-60,0],[60,0]]];
}
{
 const id='sps:siemens3SU1152AmberIndicator';
 const entry={"name":"Siemens SIRIUS ACT 3SU1152-6AA00-1AA0 amber indicator · 24 V AC/DC","category":"Actuators and indicators","prefix":"H","terminals":["X1","X2"],"kind":"load","manufacturer":"Siemens","partNumber":"3SU1152-6AA00-1AA0","ratedVoltageV":24,"source":{"title":"Siemens SIRIUS ACT 3SU1152-6AA00-1AA0 data sheet","url":"https://support.industry.siemens.com/teddatasheet/?caller=SIOS&format=pdf&language=en&mlfbs=3SU11526AA001AA0"},"terminalNotes":{"X1":"Indicator lamp terminal X1","X2":"Indicator lamp terminal X2"},"simulationLimitations":"The complete amber LED indicator is specified for 24 V AC/DC and its data sheet identifies terminals X1 and X2. The educational circuit simulator models only ideal on/off connectivity in its DC topology; it does not model AC operation, LED polarity, current, brightness, photometry or protection."};
 sourceParts[id]={
   source:'AdigunSPs',revision:'5c5426cc350900e8fae6dc468343de4f4e9b5781',discipline:'Electrical',
   category:'Measuring & Indication',family:'Pilot lights',manufacturer:entry.manufacturer,
   model:entry.name,short:'Amber · 24 V',prefix:entry.prefix,modelId:'indicator-lamp-v1',indicatorTerminals:entry.terminals,
   pins:entry.terminals,terminals:entry.terminals.map(id=>({id,label:id,name:entry.terminalNotes[id]})),
   fields:{ratedVoltageV:{type:'number',default:entry.ratedVoltageV,label:'Rated voltage (V)'},
     color:{type:'string',default:'#f59e0b',label:'Indicator color'},
     terminalLabel1:{type:'string',default:'X1',maximumLength:8},terminalLabel2:{type:'string',default:'X2',maximumLength:8}},
   specifications:{'Rated voltage':{value:24,unit:'V AC/DC'}},evidence:entry.source,documentation:entry.simulationLimitations,
   previewBounds:'-70 -30 140 68'
 };
 parts[id]=[entry.name,entry.partNumber,'M -60 0 H -12 M 12 0 H 60 M -5 5 V -4 L 0 -8 L 5 -4 V 5 Z M 9 -9 l 5 -5 M 11 -2 l 6 -2',[[-60,0],[60,0]]];
}
{
 const id='sps:siemensSirius3RT20171WB41';
 const entry={"name":"Siemens SIRIUS 3RT2017-1WB41 power contactor · 3-pole + 1 NO","category":"Contactors and relays","prefix":"K","terminals":["1/L1","3/L2","5/L3","13","A1+","2/T1","4/T2","6/T3","14","A2−"],"kind":"contactor","mainPairs":[["1/L1","2/T1"],["3/L2","4/T2"],["5/L3","6/T3"]],"coil":["A1+","A2−"],"auxNOPair":["13","14"],"coilSupply":{"kind":"dc","minimumVoltageV":20.4,"maximumVoltageV":44.4},"manufacturer":"Siemens","partNumber":"3RT2017-1WB41","source":{"title":"Siemens SIRIUS 3RT2017-1WB41 data sheet","url":"https://support.industry.siemens.com/teddatasheet/?caller=SIOS&format=pdf&language=en&mlfbs=3RT2017-1WB41"},"terminalNotes":{"13":"Normally-open auxiliary contact input","14":"Normally-open auxiliary contact output","1/L1":"Main power contact pole 1 input","2/T1":"Main power contact pole 1 output","3/L2":"Main power contact pole 2 input","4/T2":"Main power contact pole 2 output","5/L3":"Main power contact pole 3 input","6/T3":"Main power contact pole 3 output","A1+":"Contactor coil positive","A2−":"Contactor coil negative"},"simulationLimitations":"The documented 24 V DC coil energizes only from a wired modeled DC source within the published 0.85–1.85 × Uc operating range (20.4–44.4 V). Main and auxiliary contacts switch immediately in the educational connectivity model; coil power, response time, contact ratings, arc behavior, motor protection, and device performance are not simulated."};
 const points=entry.terminals.map((_,index)=>[index<5?-60:60,20*(index%5)-40]);
 const labels=points.map(([x,y],i)=>[entry.terminals[i],x,y-7]);
 const paths=[false,true].map(closed=>{
   const poles=[...entry.mainPairs,entry.auxNOPair].map((_,index)=>{
     const y=points[index][1];
     return `M -60 ${y} H -23 M 23 ${y} H 60 M -23 ${y-6} V ${y+6} M 23 ${y-6} V ${y+6} M -23 ${y} L ${closed?23:14} ${closed?y:y-9}`;
   });
   return [...poles,'M -60 40 H -21 V 51 H 21 V 40 H 60 M -21 40 H 21'].join(' ');
 });
 sourceParts[id]={
   source:'AdigunSPs',revision:'5c5426cc350900e8fae6dc468343de4f4e9b5781',discipline:'Electrical',
   category:'Contactors & Starters',family:'SIRIUS contactors',manufacturer:entry.manufacturer,
   model:entry.name,orderCode:entry.partNumber,short:entry.partNumber,prefix:entry.prefix,modelId:'sps-wired-contactor',
   pins:entry.terminals,terminals:entry.terminals.map(id=>({id,label:id,name:entry.terminalNotes[id]})),
   coilTerminals:entry.coil,coilSupply:entry.coilSupply,
   switchedContacts:{released:[],energized:[...entry.mainPairs,entry.auxNOPair].map(pair=>pair.map(pin=>entry.terminals.indexOf(pin)))},
   energizedPath:paths[1],labels,specifications:entry.terminalNotes,evidence:entry.source,
   fields:{marking:{type:'string',default:'',maximumLength:40}},
   documentation:entry.simulationLimitations,previewBounds:'-75 -58 150 125'
 };
 parts[id]=[entry.name,entry.partNumber,paths[0],points];
}
{
 const id='sps:siemens3RU21264BC0OverloadRelay';
 const entry={"name":"Siemens SIRIUS 3RU2126-4BC0 thermal overload relay · 3-pole · 1 NC + 1 NO","category":"Protection","prefix":"F","terminals":["1/L1","3/L2","5/L3","2/T1","4/T2","6/T3","95","96","97","98"],"terminalLayout":["1/L1","3/L2","5/L3","95","97","2/T1","4/T2","6/T3","96","98"],"kind":"overload-contact","normallyClosed":true,"mainPairs":[["1/L1","2/T1"],["3/L2","4/T2"],["5/L3","6/T3"]],"contactPairs":[{"terminals":["95","96"],"normallyClosed":true},{"terminals":["97","98"],"normallyClosed":false}],"manufacturer":"Siemens","partNumber":"3RU2126-4BC0","source":{"title":"Siemens SIRIUS 3RU21 overload relay data sheet","url":"https://support.industry.siemens.com/teddatasheet/?caller=SIOS&format=pdf&language=en&mlfbs=3RU2126-4BC0"},"terminalNotes":{"95":"Normally-closed trip contact input","96":"Normally-closed trip contact output","97":"Normally-open trip indication contact input","98":"Normally-open trip indication contact output","1/L1":"Three-phase main circuit · incoming phase L1","3/L2":"Three-phase main circuit · incoming phase L2","5/L3":"Three-phase main circuit · incoming phase L3","2/T1":"Three-phase main circuit · outgoing phase T1 paired with 1/L1","4/T2":"Three-phase main circuit · outgoing phase T2 paired with 3/L2","6/T3":"Three-phase main circuit · outgoing phase T3 paired with 5/L3"},"simulationLimitations":"The manufacturer identifies a three-pole thermal overload relay with one NC 95/96 auxiliary contact for contactor disconnection and one NO 97/98 trip indication contact. The three main paths are ideal pass-through connections. The trip flag is a manual simulation input; thermal/current trip, motor protection, ratings, reset dynamics, and safety performance are not simulated."};
 const points=[],labels=[];
 const pinIndex=pin=>entry.terminals.indexOf(pin);
 const groups=[...entry.mainPairs,...entry.contactPairs.map(contact=>contact.terminals)];
 groups.forEach(([from,to],index)=>{
   const y=24*index-48;
   const gridY=Math.round(y/20)*20;
   points[pinIndex(from)]=[-60,gridY];points[pinIndex(to)]=[60,gridY];
   labels.push([from,-60,gridY-7],[to,60,gridY-7]);
 });
 const wiring=entry.mainPairs.map(pair=>pair.map(pinIndex));
 const switchingSequence=[false,true].map(tripped=>entry.contactPairs.filter(c=>c.normallyClosed!==tripped).map(c=>c.terminals.map(pinIndex)));
 const switchingPaths=switchingSequence.map(state=>groups.map(([from,to],index)=>{
   const y=points[pinIndex(from)][1];
   const leads=`M -60 ${y} H -21 M 21 ${y} H 60`;
   if(index<3)return leads+` M -21 ${y-6} H 21 V ${y+6} H -21 Z M -15 ${y+4} L 15 ${y-4}`;
   const closed=state.some(pair=>pair[0]===pinIndex(from)&&pair[1]===pinIndex(to));
   return leads+` M -21 ${y-6} V ${y+6} M 21 ${y-6} V ${y+6} M -21 ${y} L ${closed?21:14} ${closed?y:y-8}`+
     (index===3?` M -7 ${y-7} L 7 ${y+7}`:'');
 }).join(' '));
 sourceParts[id]={
   source:'AdigunSPs',revision:'5c5426cc350900e8fae6dc468343de4f4e9b5781',discipline:'Electrical',
   category:'Protection Devices',family:'Thermal overload relays',manufacturer:entry.manufacturer,modelId:'ideal-terminal-block',
   model:entry.name,orderCode:entry.partNumber,short:entry.partNumber,prefix:entry.prefix,pins:entry.terminals,
   terminals:entry.terminals.map(id=>({id,label:id,name:entry.terminalNotes[id]})),wiring,switchingSequence,switchingPaths,
   fields:{switchingStep:{type:'choice',default:'1',label:'Overload state',choices:{1:'Reset',2:'Tripped'}}},
   labels,specifications:entry.terminalNotes,evidence:entry.source,documentation:entry.simulationLimitations,
   previewBounds:'-75 -58 150 116'
 };
 parts[id]=[entry.name,entry.partNumber,switchingPaths[0],points];
}
const siriusMainPairs=[['1/L1','2/T1'],['3/L2','4/T2'],['5/L3','6/T3']];
for(const id of ['autocad:schneider-electric-lc1d09bd','autocad:siemens-3rt2026-2kb40']){
 const device=sourceParts[id];
 const terminalIndex=label=>device.terminals.findIndex(pin=>pin.localNumber===label);
 const switchingSequence=[[['21','22']],[...siriusMainPairs,['13','14']]].map(groups=>
   groups.map(pair=>pair.map(terminalIndex)));
 const contactColumns=new Map(switchingSequence.flat().map(([first,second])=>{
   const terminal=device.terminals[first];
   return [terminal.x,switchingSequence[0].some(pair=>pair[1]===second)];
 }));
 const energizedArtwork=device.artwork.map(segment=>{
   const [tag,attrs,content]=segment;
   const blade=tag==='path'&&attrs.d?.match(/^M(-?\d+) -15L(-?\d+) (?:6|15)$/);
   if(!blade||!contactColumns.has(Number(blade[1])))return segment;
   const x=Number(blade[1]),opens=contactColumns.get(x);
   return [tag,{...attrs,d:`M${x} -15L${opens?x+10:x} ${opens?6:15}`},content];
 });
 Object.assign(device,{
   modelId:'manual-relay-contacts',wiring:[],switchingSequence,switchingArtwork:[device.artwork,energizedArtwork],
   fields:{...device.fields,switchingStep:{type:'choice',default:'1',label:'Coil position',
     choices:{1:'De-energized',2:'Energized'}}},
   documentation:'The selected coil position controls ideal continuity of the three main poles and auxiliary contacts. Coil current and automatic operation are excluded.'
 });
}
function siriusClosedMainArtwork(artwork){
 return artwork.map(([tag,attrs,content])=>{
   const contact=tag==='path'&&attrs.d?.match(/^M(-?\d+) -34L(-?\d+) -14$/);
   return contact?[tag,{...attrs,d:`M${contact[1]} -34L${contact[1]} -14`},content]:[tag,attrs,content];
 });
}
for(const code of ['3rv2011-1ja10','3rv2011-0fa10','3rv2021-4aa10']){
 const device=sourceParts['autocad:siemens-'+code];
 const profile={"source":{"title":"Siemens SIRIUS "+code.toUpperCase()+" data sheet","url":"https://support.industry.siemens.com/teddatasheet/?caller=SIOS&format=pdf&language=en&mlfbs="+code.toUpperCase()},"mainPairs":siriusMainPairs,"simulationLimitations":"Three main-pole terminal pairs are manually opened and closed together. This is ideal continuity only; thermal/magnetic trip behavior, current adjustment, arc behavior and protective performance are not simulated."};
 const polePairs=profile.mainPairs.map(pair=>pair.map(label=>device.terminals.findIndex(pin=>pin.localNumber===label)));
 if(polePairs.some(pair=>pair.includes(-1)))throw Error('SIRIUS motor breaker terminal mismatch');
 const closedArtwork=siriusClosedMainArtwork(device.artwork);
 Object.assign(device,{
   modelId:'ideal-terminal-block',wiring:[],switchingSequence:[polePairs,[]],
   switchingArtwork:[closedArtwork,device.artwork],
   fields:{...device.fields,switchingStep:{type:'choice',default:'1',label:'Breaker position',choices:{1:'Closed',2:'Open'}}},
   ...(code==='3rv2011-1ja10'?{secondarySource:{name:'AdigunSPs',revision:'5c5426cc350900e8fae6dc468343de4f4e9b5781',source:profile.source}}:{}),
   documentation:profile.simulationLimitations
 });
}
{
 const device=sourceParts['autocad:siemens-3ru2126-4ab0'];
 const terminalIndex=label=>device.terminals.findIndex(pin=>pin.localNumber===label);
 const wiring=siriusMainPairs.map(pair=>pair.map(terminalIndex));
 const switchingSequence=[[['95','96']],[['97','98']]].map(groups=>groups.map(pair=>pair.map(terminalIndex)));
 const mainArtwork=siriusClosedMainArtwork(device.artwork);
 const switchingArtwork=switchingSequence.map(([closed])=>{
   const a=device.terminals[closed[0]],b=device.terminals[closed[1]];
   const link=['path',{d:`M ${a.x} ${a.y} H ${a.x-10} V ${b.y} H ${b.x}`},''];
   return [...mainArtwork,link];
 });
 Object.assign(device,{
   modelId:'ideal-terminal-block',wiring,switchingSequence,switchingArtwork,
   fields:{...device.fields,switchingStep:{type:'choice',default:'1',label:'Overload state',choices:{1:'Reset',2:'Tripped'}}},
   documentation:'The three main paths remain continuous. Reset closes 95–96 and Tripped closes 97–98. Thermal trip and clearing behavior are excluded.'
 });
}
// AdigunSPs electrical.js and electrical-ui.js · WEG terminal-board profiles.
const wegMotorProfiles=[{"id":"wegW22XBCMotor","name":"WEG W22XB-C hazardous-area motor family · 6-lead terminal board","category":"Motors","prefix":"M","terminals":["U1","V1","W1","U2","V2","W2"],"kind":"motor","windingPairs":[["U1","U2"],["V1","V2"],["W1","W2"]],"manufacturer":"WEG","partNumber":"W22XB-C · frame 315–500 family reference","source":{"title":"WEG W22XB-C motor instruction manual · connection diagrams","url":"https://static.weg.net/medias/downloadcenter/h4f/hcf/WEG-hazardous-area-motors-instructions-manual-w22xb-c-315-500-110.11-manual-english-dcpreview_130Wx180.pdf"},"terminalNotes":{"U1":"Stator winding U start","V1":"Stator winding V start","W1":"Stator winding W start","U2":"Stator winding U finish","V2":"Stator winding V finish","W2":"Stator winding W finish"},"simulationLimitations":"Manufacturer documentation shows the W22XB-C six-lead U/V/W terminal board and star/delta connection diagrams. This is a motor-family reference, not an order-specific model; ratings, star/delta links, motor physics and hazardous-area compliance are not simulated."},{"id":"wegW22IE2Motor","name":"WEG W22 IE2 three-phase motor · 1.5 kW · 4-pole · 90L · 220–240/380–415/460 V","category":"Motors","prefix":"M","terminals":["U1","V1","W1","U2","V2","W2","PE"],"kind":"motor","windingPairs":[["U1","U2"],["V1","V2"],["W1","W2"]],"manufacturer":"WEG","partNumber":"11673230","source":{"title":"WEG W22 IE2 1.5 kW 4P 90L product 11673230","url":"https://www.weg.net/catalog/weg/FR/fr/Electric-Motors/Low-Voltage-IEC-Motors/Three-Phase/W22-/W22-IE2-1-5-kW-4P-90L-3Ph-220-230-240-380-400-415-460-V-50-Hz-IC411---TEFC---B14T/p/11673230"},"sources":[{"title":"WEG safe-area motor installation manual · connections and grounding","url":"https://static.weg.net/medias/downloadcenter/ha6/h39/WEG-WMO-safe-area-50033244-manual-pt-en-es.pdf"}],"terminalNotes":{"U1":"Stator winding U start","V1":"Stator winding V start","W1":"Stator winding W start","U2":"Stator winding U finish","V2":"Stator winding V finish","W2":"Stator winding W finish","PE":"Protective earth to the motor housing"},"simulationLimitations":"WEG product data identifies this 1.5 kW, 4-pole, 90L, 50 Hz, IP55 motor and its 220–240/380–415/460 V range. The educational motor reports energized only with three distinct supply phases wired into a valid star or delta arrangement across U1/V1/W1 and U2/V2/W2. Wire PE to the housing terminal. AC waveforms, current, torque/speed, efficiency, protection, startup transients and physical grounding are not simulated; verify nameplate connections before real installation."}];
for(const entry of wegMotorProfiles){
 const id='sps:'+entry.id,earth=entry.terminals.includes('PE');
 const points=[[-40,-60],[0,-60],[40,-60],[-40,60],[0,60],[40,60],...(earth?[[60,0]]:[])];
 const path='M -40 -60 V -37 L -15 -21 M 0 -60 V -23 M 40 -60 V -37 L 15 -21 '+
   'M -40 60 V 37 L -15 21 M 0 60 V 23 M 40 60 V 37 L 15 21'+(earth?' M 60 0 H 23':'');
 sourceParts[id]={
   source:'AdigunSPs',revision:'5c5426cc350900e8fae6dc468343de4f4e9b5781',discipline:'Electrical',
   category:'Motors',family:'WEG W22 induction motors',manufacturer:entry.manufacturer,
   model:entry.name,short:earth?entry.partNumber:'W22XB-C',prefix:entry.prefix,
   modelId:'sps-weg-motor',pins:entry.terminals,terminals:entry.terminals.map(id=>({id,label:id,name:entry.terminalNotes[id]})),
   circles:[[0,0,23]],labels:[['M',0,4],...points.map(([x,y],index)=>[entry.terminals[index],x,y-8])],
   fields:{marking:{type:'string',default:'',maximumLength:40}},specifications:entry.terminalNotes,
   evidence:[entry.source,...(entry.sources??[])],previewBounds:'-75 -82 150 158',
   documentation:'Checks star/delta links and phase sequence with three distinct supply phases. Current, torque, speed, protection and installation compliance are outside this model.'
 };
 parts[id]=[entry.name,entry.partNumber,path,points];
}
// AdigunSPs electrical distribution symbols, with each source terminal on the 20 px grid.
const spsDistribution=[{"id":"dcPowerRail","name":"24 V DC distribution rail","category":"Terminals and wiring","prefix":"XR","terminals":["1","2","3","4","5","6","7","8"],"kind":"junction"},{"id":"neutralRail","name":"Neutral distribution rail · N","category":"Terminals and wiring","prefix":"XN","terminals":["N1","N2","N3","N4","N5","N6","N7","N8"],"kind":"junction"},{"id":"groundCommon","name":"Ground / common node · simulated equipotential","category":"Terminals and wiring","prefix":"COM","terminals":["COM1","COM2","COM3","COM4"],"kind":"junction"}];
for(const entry of spsDistribution){
 const id='sps:'+entry.id,common=entry.id==='groundCommon';
 const points=entry.terminals.map((_,index)=>[20*index-entry.terminals.length*10,40]);
 const left=points[0][0],right=points.at(-1)[0],middle=(left+right)/2;
 const path=`M ${left} 0 H ${right} `+points.map(([x,y])=>`M ${x} 0 V ${y}`).join(' ');
 sourceParts[id]={
   source:'AdigunSPs',revision:'5c5426cc350900e8fae6dc468343de4f4e9b5781',discipline:'Electrical',
   category:'Wiring & Cables',family:'Distribution rails and commons',model:entry.name,
   short:common?'Common':entry.id==='neutralRail'?'Neutral rail':'24 V rail',prefix:entry.prefix,
   modelId:'ideal-terminal-block',pins:entry.terminals,terminals:entry.terminals.map(id=>({id,label:id,kind:'power',direction:'bidirectional'})),
   wiring:[points.map((_,index)=>index)],fields:{marking:{type:'string',default:'',maximumLength:40}},
   circles:points.map(([x])=>[x,0,2.7,'currentColor']),
   labels:[[common?'COM':entry.id==='neutralRail'?'N':'+24 V DC',middle,-12],
     ...points.map(([x,y],index)=>[entry.terminals[index],x,y+13])],
   previewBounds:`${left-12} -34 ${right-left+24} 96`,
   documentation:'All terminals belong to one equipotential net. Connect the intended supply, neutral, or return externally.'
 };
 parts[id]=[entry.name,'',path,points];
}
const spsMultiConductorTerminals=[{"id":"junction","name":"electrical junction","category":"Terminals and wiring","prefix":"J","terminals":["1","2","3","4"],"kind":"junction"},{"id":"phoenixPT25Twin","name":"Phoenix Contact PT 2,5-TWIN · 3209549","category":"Terminals and wiring","prefix":"X","terminals":["1","2","3"],"kind":"junction","manufacturer":"Phoenix Contact","partNumber":"3209549","ratedVoltageV":800,"ratedCurrentA":24,"commonGroups":[{"terminals":["1","2","3"],"relationship":"one potential"}],"source":{"title":"Phoenix Contact PT 2,5-TWIN data sheet","url":"https://www.phoenixcontact.com/en-us/products/multi-conductor-terminal-block-pt-25-twin-3209549?type=pdf","terminalMapPages":[2,7]},"terminalNotes":{"1":"Twin-side conductor connection · editor port 1","2":"Twin-side conductor connection · editor port 2","3":"Single-side conductor connection · editor port 3"},"simulationLimitations":"Three push-in connections form one ideal node. The editor numbers are positional labels. Resistance, heating, conductor fit, mounting, and rating enforcement are outside the model."},{"id":"phoenixPT25Quattro","name":"Phoenix Contact PT 2,5-QUATTRO · 3209578","category":"Terminals and wiring","prefix":"X","terminals":["1","2","3","4"],"kind":"junction","manufacturer":"Phoenix Contact","partNumber":"3209578","ratedVoltageV":800,"ratedCurrentA":24,"commonGroups":[{"terminals":["1","2","3","4"],"relationship":"one potential"}],"source":{"title":"Phoenix Contact PT 2,5-QUATTRO data sheet","url":"https://www.phoenixcontact.com/en-us/products/multi-conductor-terminal-block-pt-25-quattro-3209578?type=pdf","terminalMapSection":"Product properties · 4 connections, 1 potential"},"simulationLimitations":"Four push-in connections share one ideal node. Numbers 1–4 are editor labels. The model omits resistance, heating, wire fit and rating enforcement."}];
const spsTerminalSymbols={
 junction:{points:[[-60,0],[0,-60],[60,0],[0,60]],path:'M -60 0 H 60 M 0 -60 V 60',circles:[[0,0,5,'currentColor']],bounds:'-72 -72 144 144'},
 phoenixPT25Twin:{points:[[-60,-20],[-60,20],[60,0]],path:'M -40 -36 H 40 V 36 H -40 Z M -60 -20 H 0 V 20 H -60 M 0 0 H 60',circles:[[-25,-20,3,'currentColor'],[-25,20,3,'currentColor'],[25,0,3,'currentColor']],bounds:'-72 -48 144 96'},
 phoenixPT25Quattro:{points:[[-40,40],[-20,40],[0,40],[20,40]],path:'M -56 -28 H 36 V 28 H -56 Z M -40 4 H 20 M -40 4 V 40 M -20 4 V 40 M 0 4 V 40 M 20 4 V 40',circles:[-40,-20,0,20].map(x=>[x,16,3,'currentColor']),bounds:'-66 -40 112 92'}
};
for(const entry of spsMultiConductorTerminals){
 const id='sps:'+entry.id, symbol=spsTerminalSymbols[entry.id];
 sourceParts[id]={
   source:'AdigunSPs',revision:'5c5426cc350900e8fae6dc468343de4f4e9b5781',discipline:'Electrical',
   category:'Wiring & Cables',family:'Multi-conductor terminals',model:entry.name,
   short:entry.id==='junction'?'Junction':entry.terminals.length===3?'PT Twin':'PT Quattro',
   prefix:entry.prefix,manufacturer:entry.manufacturer,partNumber:entry.partNumber,
   libraryAliasOf:entry.partNumber?'sps:phoenix-contact:'+entry.partNumber:undefined,
   modelId:'ideal-terminal-block',pins:entry.terminals,
   terminals:entry.terminals.map(id=>({id,label:id,kind:'power',direction:'bidirectional'})),
   wiring:[symbol.points.map((_,index)=>index)],fields:{marking:{type:'string',default:'',maximumLength:40}},
   circles:symbol.circles,previewBounds:symbol.bounds,
   specifications:entry.source?{'Rated voltage':entry.ratedVoltageV+' V','Rated current':entry.ratedCurrentA+' A','Source document':entry.source.url,...entry.terminalNotes}:undefined,
   documentation:entry.simulationLimitations??'Four grid-aligned branches share one electrical node.'
 };
 parts[id]=[entry.name,entry.partNumber??'',symbol.path,symbol.points];
}
const spsLoads=[{"id":"relayCoil","name":"control relay coil · 24 V DC simulation","category":"Contactors and relays","prefix":"K","terminals":["A1","A2"],"coil":["A1","A2"],"kind":"load"},{"id":"pilotLamp","name":"pilot lamp","category":"Actuators and indicators","prefix":"H","terminals":["X1","X2"],"kind":"load"},{"id":"solenoidValve","name":"solenoid valve coil · 24 V DC simulation","category":"Actuators and indicators","prefix":"Y","terminals":["A1","A2"],"kind":"load"},{"id":"buzzer","name":"Audible buzzer · on/off simulation","category":"Actuators and indicators","prefix":"H","terminals":["X1","X2"],"kind":"load"},{"id":"heaterElement","name":"Heater element · on/off simulation","category":"Actuators and indicators","prefix":"E","terminals":["1","2"],"kind":"load"}];
const spsLoadSymbols={
 relayCoil:{name:'Relay coil',path:'M -60 0 H -18 M 18 0 H 60 M -18 -18 H 18 V 18 H -18 Z',labels:[['K',0,4]],state:'Energized'},
 pilotLamp:{name:'Pilot lamp',path:'M -60 0 H -20 M 20 0 H 60 M -11 -11 L 11 11 M 11 -11 L -11 11',circles:[[0,0,20,'none']],state:'Lit'},
 solenoidValve:{name:'Valve coil',path:'M -60 0 H -24 M 24 0 H 60 M -24 -15 H 24 V 15 H -24 Z',labels:[['Y',0,4]],state:'Energized'},
 buzzer:{name:'Buzzer',path:'M -60 0 H -24 M 36 0 H 60 M -24 -7 H -13 L 2 -19 V 19 L -13 7 H -24 Z M 11 -10 Q 27 0 11 10 M 18 -16 Q 43 0 18 16',state:'Sounding'},
 heaterElement:{name:'Heater',path:'M -60 0 H -33 M 33 0 H 60 M -33 -18 H 33 V 18 H -33 Z M -27 7 Q -20 -15 -13 7 T 1 7 T 15 7 T 29 7',state:'Heating'}
};
for(const entry of spsLoads){
 const id='sps:'+entry.id, symbol=spsLoadSymbols[entry.id];
 sourceParts[id]={
   source:'AdigunSPs',revision:'5c5426cc350900e8fae6dc468343de4f4e9b5781',discipline:'Electrical',
   category:entry.category,family:entry.id==='relayCoil'?'Coils':'24 V DC loads',
   model:entry.name,short:symbol.name,prefix:entry.prefix,modelId:'sps-ideal-dc-load',loadActiveState:symbol.state,
   pins:entry.terminals,terminals:entry.terminals.map(id=>({id,label:id,kind:'power',direction:'input'})),
   fields:{ratedVoltageV:{type:'number',default:24,min:0.1,label:'Rated DC voltage (V)'}},
   circles:symbol.circles,labels:[...(symbol.labels??[]),[entry.terminals[0],-47,15],[entry.terminals[1],47,15]],
   previewBounds:'-72 -32 144 64',
   documentation:'Ideal on/off indication at the configured DC voltage. Current draw and physical output are outside this model.'
 };
 parts[id]=[entry.name,'24 V DC',symbol.path,[[-60,0],[60,0]]];
}
const spsManualSwitches=[{"id":"emergencyStopNC","name":"Emergency-stop switch · latching NC model","category":"Control devices","prefix":"ES","terminals":["11","12"],"kind":"manual-switch","normallyClosed":true},{"id":"toggleSwitchNO","name":"Maintained toggle switch · NO","category":"Control devices","prefix":"SA","terminals":["13","14"],"kind":"manual-switch","normallyClosed":false},{"id":"toggleSwitchNC","name":"Maintained toggle switch · NC","category":"Control devices","prefix":"SA","terminals":["21","22"],"kind":"manual-switch","normallyClosed":true},{"id":"circuitBreaker","name":"manually-reset circuit breaker","category":"Protection","prefix":"QF","terminals":["1","2"],"kind":"manual-switch","normallyClosed":false,"initialClosed":true},{"id":"fuse","name":"fuse · replace-after-open simulation","category":"Protection","prefix":"FU","terminals":["1","2"],"kind":"manual-switch","normallyClosed":false,"initialClosed":true,"replaceAfterTrip":true}];
for(const entry of spsManualSwitches){
 const id='sps:'+entry.id, fuse=entry.replaceAfterTrip===true, stop=entry.id==='emergencyStopNC',breaker=entry.id==='circuitBreaker';
 const label=fuse?'Fuse':stop?'E-stop':breaker?'Breaker':entry.normallyClosed?'Toggle NC':'Toggle NO';
 const choices=fuse?{closed:'Intact / replaced',open:'Blown'}:stop?{closed:'Released / reset',open:'Pressed / latched'}:
   breaker?{closed:'Closed / reset',open:'Open / tripped'}:{closed:'Closed',open:'Open'};
 const knife=fuse?{closed:'M -20 6 L 20 -6',open:'M -20 6 L -7 2 M 7 -2 L 20 -6'}:
   {closed:'M -24 0 H 24',open:'M -24 0 L 19 -13'};
 const base=fuse?'M -60 0 H -27 M 27 0 H 60 M -27 -12 H 27 V 12 H -27 Z':
   'M -60 0 H -24 M 24 0 H 60'+(stop?' M 0 -7 V -25 M -16 -25 H 16 M -16 -25 Q -16 -34 0 -34 Q 16 -34 16 -25':'');
 sourceParts[id]={
   source:'AdigunSPs',revision:'5c5426cc350900e8fae6dc468343de4f4e9b5781',discipline:'Electrical',
   category:entry.category,family:fuse||breaker?'Manual protection':'Maintained switches',model:entry.name,
   short:label,prefix:entry.prefix,modelId:'ideal-terminal-block',pins:entry.terminals,
   terminals:entry.terminals.map(id=>({id,label:id,kind:'power',direction:'bidirectional'})),
   knife,wiring:[[0,1]],fields:{knifePosition:{type:'choice',label:fuse?'Fuse state':'Switch state',
     default:entry.initialClosed||entry.normallyClosed?'closed':'open',choices}},
   circles:fuse?undefined:[[-24,0,3,'currentColor'],[24,0,3,'currentColor']],
   labels:[[entry.terminals[0],-45,14],[entry.terminals[1],45,14]],previewBounds:'-72 -43 144 74',
   documentation:fuse||breaker?'Manual continuity simulation. Automatic current-based tripping is outside this model.':
     'Maintained contact state persists until changed in Properties.'
 };
 parts[id]=[entry.name,'',base,[[-60,0],[60,0]]];
}
{
 const id='sps:selectorSwitch', entry={"name":"two-position selector switch · SPDT model","category":"Control devices","prefix":"SA","terminals":["11","12","14"],"kind":"selector-switch","positionPairs":{"I":["11","12"],"II":["11","14"]}};
 const points=[[-60,0],[60,-20],[60,20]];
 const base='M -60 0 H -27 M 27 -20 H 60 M 27 20 H 60 M -8 -19 V -33 M -19 -33 H 3';
 const switchingPaths=[base+' M -27 0 L 27 -20',base+' M -27 0 L 27 20'];
 sourceParts[id]={
   source:'AdigunSPs',revision:'5c5426cc350900e8fae6dc468343de4f4e9b5781',discipline:'Electrical',
   category:entry.category,family:'Maintained switches',model:entry.name,short:'Selector I/II',
   prefix:entry.prefix,modelId:'ideal-terminal-block',pins:entry.terminals,
   terminals:entry.terminals.map(id=>({id,label:id,kind:'power',direction:'bidirectional'})),
   wiring:[],switchingPaths,switchingSequence:['I','II'].map(position=>[entry.positionPairs[position].map(pin=>entry.terminals.indexOf(pin))]),
   fields:{switchingStep:{type:'choice',default:'1',label:'Selector position',choices:{1:'I · 11–12',2:'II · 11–14'}}},
   circles:[[-27,0,3,'currentColor'],[27,-20,3,'currentColor'],[27,20,3,'currentColor']],
   labels:[['11',-47,-7],['12',47,-27],['14',47,35]],previewBounds:'-72 -43 144 86'
 };
 parts[id]=[entry.name,'',switchingPaths[0],points];
}
const spsSensorContacts=[{"id":"limitSwitchNO","name":"normally-open limit switch","category":"Sensors","prefix":"B","terminals":["13","14"],"kind":"contact","normallyClosed":false},{"id":"limitSwitchNC","name":"normally-closed limit switch","category":"Sensors","prefix":"B","terminals":["21","22"],"kind":"contact","normallyClosed":true},{"id":"proximityNO","name":"proximity sensor · NO simulation","category":"Sensors","prefix":"B","terminals":["1","2"],"kind":"contact","normallyClosed":false},{"id":"proximityNC","name":"proximity sensor · NC simulation","category":"Sensors","prefix":"B","terminals":["1","2"],"kind":"contact","normallyClosed":true},{"id":"photoelectricNO","name":"photoelectric sensor · NO simulation","category":"Sensors","prefix":"B","terminals":["1","2"],"kind":"contact","normallyClosed":false},{"id":"photoelectricNC","name":"photoelectric sensor · NC simulation","category":"Sensors","prefix":"B","terminals":["1","2"],"kind":"contact","normallyClosed":true},{"id":"pressureSwitchNO","name":"Pressure switch · NO simulation","category":"Sensors","prefix":"B","terminals":["13","14"],"kind":"contact","normallyClosed":false},{"id":"temperatureSwitchNO","name":"Temperature switch · NO simulation","category":"Sensors","prefix":"B","terminals":["13","14"],"kind":"contact","normallyClosed":false},{"id":"temperatureSwitchNC","name":"Temperature switch · NC simulation","category":"Sensors","prefix":"B","terminals":["21","22"],"kind":"contact","normallyClosed":true},{"id":"floatSwitchNO","name":"Float switch · NO simulation","category":"Sensors","prefix":"B","terminals":["13","14"],"kind":"contact","normallyClosed":false},{"id":"auxiliaryNO","name":"normally-open auxiliary contact","category":"Contactors and relays","prefix":"K","terminals":["13","14"],"kind":"contact","normallyClosed":false},{"id":"auxiliaryNC","name":"normally-closed auxiliary contact","category":"Contactors and relays","prefix":"K","terminals":["21","22"],"kind":"contact","normallyClosed":true}];
export const isSpsAuxiliaryCoil=part=>part?.type==='sps:relayCoil'||sourceParts[part?.type]?.modelId==='sps-wired-contactor';
const spsContactFamilies={"limitSwitch":"Limit switches","proximity":"Proximity sensors","photoelectric":"Photoelectric sensors","pressureSwitch":"Pressure switches","temperatureSwitch":"Temperature switches","floatSwitch":"Float switches","auxiliary":"Auxiliary contacts"};
for(const entry of spsSensorContacts){
 const type='sps:'+entry.id, stem=entry.id.replace(/N[OC]$/,'');
 const auxiliary=stem==='auxiliary', suffix=entry.normallyClosed?'NC':'NO';
 const base='M -60 0 H -24 M 24 0 H 60';
 const closed=base+' M -24 0 H 24',open=base+' M -24 0 L 19 -13';
 const switchingPaths=entry.normallyClosed?[closed,open]:[open,closed];
 sourceParts[type]={
   source:'AdigunSPs',revision:'5c5426cc350900e8fae6dc468343de4f4e9b5781',discipline:'Electrical',
   category:entry.category,family:spsContactFamilies[stem],model:entry.name,short:spsContactFamilies[stem].replace(/(?:es|s)$/,'')+' '+suffix,
   prefix:entry.prefix,modelId:'ideal-terminal-block',pins:entry.terminals,
   terminals:entry.terminals.map(id=>({id,label:id,kind:'signal',direction:'bidirectional'})),
   wiring:[],switchingPaths,switchingSequence:entry.normallyClosed?[[[0,1]],[]]:[[],[[0,1]]],
   fields:{switchingStep:{type:'choice',default:'1',label:'Contact input',choices:{1:'Released',2:'Actuated'}},
     ...(auxiliary?{linkedCoilId:{type:'string',default:'',label:'Linked coil'}}:{})},
   circles:[[-24,0,3,'currentColor'],[24,0,3,'currentColor']],
   labels:[[suffix,0,-24],[entry.terminals[0],-47,15],[entry.terminals[1],47,15]],previewBounds:'-72 -38 144 68',
   documentation:auxiliary?'Ideal auxiliary contact. A linked coil controls actuation during simulation.':
     'Ideal sensor contact with manual actuation in Properties.'
 };
 parts[type]=[entry.name,'',switchingPaths[0],[[-60,0],[60,0]]];
}
const spsWiringTerminals=[{"id":"terminal","name":"feed-through terminal block","category":"Terminals and wiring","prefix":"X","terminals":["1","2"],"kind":"pass-through"},{"id":"protectiveEarth","name":"Protective-earth terminal","category":"Terminals and wiring","prefix":"PE","terminals":["PE"],"kind":"earth"}];
for(const entry of spsWiringTerminals){
 const type='sps:'+entry.id,earth=entry.kind==='earth';
 const path=earth?'M 0 -40 V 10 M -24 10 H 24 M -16 19 H 16 M -8 28 H 8':
   'M -60 0 H -24 M 24 0 H 60 M -24 -14 H 24 V 14 H -24 Z M -24 0 H 24';
 const points=earth?[[0,-40]]:[[-60,0],[60,0]];
 sourceParts[type]={
   source:'AdigunSPs',revision:'5c5426cc350900e8fae6dc468343de4f4e9b5781',discipline:'Electrical',
   category:'Wiring & Cables',family:earth?'Protective earth':'Feed-through terminals',model:entry.name,
   short:earth?'PE':'Feed-through',prefix:entry.prefix,modelId:'ideal-terminal-block',pins:entry.terminals,
   terminals:entry.terminals.map(id=>({id,label:id,kind:'power',direction:'bidirectional'})),
   wiring:earth?[]:[[0,1]],fields:{marking:{type:'string',default:'',maximumLength:40}},
   labels:earth?[['PE',18,-15]]:[['1',-46,15],['2',46,15]],
   previewBounds:earth?'-34 -50 68 88':'-72 -33 144 66',
   documentation:earth?'Protective-earth connection point. Draw explicit bonds to connect it to other nets.':
     'Both terminals share one electrical net.'
 };
 parts[type]=[entry.name,'',path,points];
}
{
 const id='sps:analogSignalSource',entry={"name":"analog signal source · scalar simulation","category":"Sensors","prefix":"B","terminals":["SIG+","SIG−"],"kind":"analog-signal-source","signalModel":"tag-scaled scalar; no voltage physics"};
 sourceParts[id]={
   source:'AdigunSPs',revision:'5c5426cc350900e8fae6dc468343de4f4e9b5781',discipline:'Electrical',
   category:entry.category,family:'Analog signal sources',model:entry.name,short:'Scalar source',prefix:entry.prefix,
   modelId:'sps-scalar-source',pins:entry.terminals,terminals:entry.terminals.map(id=>({id,label:id,kind:'signal',direction:'output'})),
   fields:{signalValue:{type:'number',default:0,label:'Signal value'},signalUnit:{type:'string',default:'',label:'Engineering unit',maximumLength:16}},
   circles:[[0,0,20]],labels:[['SIG+',-49,-10],['SIG−',49,-10]],previewBounds:'-72 -32 144 64',
   documentation:'Ideal scalar output on the signal pair. The engineering value and unit are transmitted without voltage or current modeling.'
 };
 parts[id]=[entry.name,'','M -60 0 H -20 M 20 0 H 60 M -14 0 H -6 L -1 -10 L 5 10 L 10 0 H 14',[[-60,0],[60,0]]];
}
{
 const id='sps:thermocoupleTemperatureSource', name='Thermocouple temperature source · °C';
 const pins=['SIG+','SIG−'];
 sourceParts[id]={
   source:'AdigunSPs',revision:'5c5426cc350900e8fae6dc468343de4f4e9b5781',discipline:'Electrical',
   category:'Sensors',family:'Temperature sources',model:name,short:'Thermocouple',prefix:'B',
   modelId:'sps-scalar-source',signalUnit:'°C',pins,
   terminals:pins.map(id=>({id,label:id,kind:'signal',direction:'output'})),
   fields:{signalValue:{type:'number',default:20,min:-273.15,label:'Temperature (°C)'}},
   circles:[[0,0,20]],labels:[['TC',0,-26],['SIG+',-47,15],['SIG−',47,15]],previewBounds:'-72 -39 144 72',
   documentation:'Outputs an ideal compensated temperature reading through the two signal terminals. Thermocouple voltage and cold-junction dynamics are outside this model.'
 };
 parts[id]=[name,'','M -60 0 H -20 M 20 0 H 60 M -12 0 H -6 L -2 -9 L 4 9 L 8 0 H 12',[[-60,0],[60,0]]];
}
for(const source of [true,false]){
 const id=source?'sps:analogVoltageSource':'sps:analogVoltageIndicator';
 const name=source?'Differential voltage source · volts':'Differential voltage indicator · volts';
 const pins=['SIG+','SIG−'];
 const path=source?'M -60 0 H -20 M 20 0 H 60 M -12 0 H -6 L -2 -9 L 4 9 L 8 0 H 12':'M -60 0 H -20 M 20 0 H 60 M -8 -8 L 0 9 L 8 -8';
 sourceParts[id]={
   source:'AdigunSPs',revision:'5c5426cc350900e8fae6dc468343de4f4e9b5781',discipline:'Electrical',
   category:source?'Sensors':'Measuring & Indication',family:source?'Analog signal sources':'Analog indicators',
   short:source?'Voltage out':'Voltage in',prefix:source?'B':'Y',model:name,
   modelId:source?'sps-scalar-source':'sps-scalar-indicator',signalKind:'differential-voltage',signalUnit:'V',
   pins,terminals:pins.map(id=>({id,label:id,kind:'signal',direction:source?'output':'input'})),
   fields:source?{signalValue:{type:'number',default:0,label:'Differential voltage (V)'}}:undefined,
   circles:[[0,0,20]],labels:[['SIG+',-47,15],['SIG−',47,15]],previewBounds:'-72 -33 144 66',
   documentation:'Ideal differential signal on the wired terminal pair. Reversing the indicator leads reverses the reading.'
 };
 parts[id]=[name,'',path,[[-60,0],[60,0]]];
}
const spsCurrentSignals=[{"id":"analogCurrentSource","name":"Four-wire current source · milliamps","category":"Sensors","prefix":"B","kind":"analog-signal-source","terminals":["L+","M","SIG+","SIG−"],"signalModel":"Ideal externally powered current signal (mA)","analogSignalUnit":"mA","signalPowerPins":{"positive":"L+","negative":"M","minimumVoltageV":20.4,"maximumVoltageV":28.8}},{"id":"analogLoopCurrentSource","name":"Two-wire loop-powered transmitter · milliamps","category":"Sensors","prefix":"B","kind":"analog-signal-source","terminals":["L+","IOUT"],"signalModel":"Ideal loop-powered current signal (mA)","analogSignalUnit":"mA","signalLoop":{"supplyPin":"L+","outputPin":"IOUT","minimumVoltageV":20.4,"maximumVoltageV":28.8},"terminalNotes":{"L+":"Positive loop supply","IOUT":"Current output to receiver input"}},{"id":"analogCurrentIndicator","name":"Current indicator · milliamps","category":"Actuators and indicators","prefix":"Y","terminals":["SIG+","SIG−"],"kind":"analog-signal-indicator","signalModel":"Ideal current reading (mA)","analogSignalUnit":"mA"}];
for(const entry of spsCurrentSignals){
 const id='sps:'+entry.id, source=entry.kind==='analog-signal-source', external=Boolean(entry.signalPowerPins);
 const points=external?[[-60,-20],[-60,20],[60,-20],[60,20]]:[[-60,0],[60,0]];
 const path=external?'M -60 -20 H -28 M -60 20 H -28 M 28 -20 H 60 M 28 20 H 60 M -28 -34 H 28 V 34 H -28 Z M -13 0 H -5 L 0 -10 L 5 10 L 9 0 H 13':
   'M -60 0 H -20 M 20 0 H 60'+(source?' M -12 0 H -6 L -2 -9 L 4 9 L 8 0 H 12':'');
 sourceParts[id]={
   source:'AdigunSPs',revision:'5c5426cc350900e8fae6dc468343de4f4e9b5781',discipline:'Electrical',
   category:source?'Sensors':'Measuring & Indication',family:source?'Analog signal sources':'Analog indicators',
   short:external?'4-wire mA':source?'Loop mA':'mA input',prefix:entry.prefix,model:entry.name,
   modelId:source?'sps-scalar-source':'sps-scalar-indicator',signalKind:'current',signalUnit:'mA',
   signalPowerPins:entry.signalPowerPins,signalLoop:entry.signalLoop,
   pins:entry.terminals,terminals:entry.terminals.map(id=>({id,label:id,name:entry.terminalNotes?.[id],kind:id==='L+'||id==='M'?'power':'signal',direction:source&&id!=='L+'&&id!=='M'?'output':'input'})),
   fields:source?{signalValue:{type:'number',default:4,min:0,label:'Current (mA)'}}:undefined,
   circles:external?undefined:[[0,0,20]],labels:[...(source?[]:[['mA',0,4]]),...points.map(([x,y],i)=>[entry.terminals[i],x*.78,y+14])],
   previewBounds:'-72 -44 144 88',documentation:entry.signalModel+'. Supply and return connections must match the terminal diagram.'
 };
 parts[id]=[entry.name,'',path,points];
}
const spsResistanceSensors=[{"id":"rtdTemperatureSource","name":"RTD temperature source · °C","category":"Sensors","prefix":"B","terminals":["SIG+","SIG−","I+","I−"],"sensorPairs":[["SIG+","I+"],["SIG−","I−"]],"kind":"analog-signal-source","analogSignalUnit":"°C","signalModel":"Ideal RTD temperature (°C)"},{"id":"resistanceSource","name":"Resistance source · ohms","category":"Sensors","prefix":"B","terminals":["SIG+","SIG−","I+","I−"],"sensorPairs":[["SIG+","I+"],["SIG−","I−"]],"kind":"analog-signal-source","analogSignalUnit":"Ω","signalModel":"Ideal resistance (Ω)"}];
for(const entry of spsResistanceSensors){
 const id='sps:'+entry.id,rtd=entry.id==='rtdTemperatureSource';
 const points=[[-60,-20],[60,-20],[-60,20],[60,20]];
 const path='M -60 -20 H -33 V 20 H -60 M 60 -20 H 33 V 20 H 60 M -33 0 H -22 M 22 0 H 33 M -22 -11 H 22 V 11 H -22 Z'+
   (rtd?' M -15 18 L 15 -17 H 23':'');
 sourceParts[id]={
   source:'AdigunSPs',revision:'5c5426cc350900e8fae6dc468343de4f4e9b5781',discipline:'Electrical',
   category:entry.category,family:rtd?'Temperature sources':'Resistance sources',model:entry.name,short:rtd?'RTD':'Resistance',
   prefix:entry.prefix,modelId:'sps-scalar-source',signalUnit:entry.analogSignalUnit,pins:entry.terminals,
   terminals:entry.terminals.map((id,i)=>({id,label:id,kind:'signal',direction:i<2?'output':'input'})),
   wiring:entry.sensorPairs.map(pair=>pair.map(id=>entry.terminals.indexOf(id))),
   fields:{signalValue:{type:'number',default:rtd?20:100,min:rtd?-273.15:0,label:rtd?'Temperature (°C)':'Resistance (Ω)'}},
   circles:[[-33,0,2.5,'currentColor'],[33,0,2.5,'currentColor']],
   labels:points.map(([x,y],i)=>[entry.terminals[i],x*.8,y-7]),previewBounds:'-72 -40 144 76',
   documentation:entry.signalModel+'. Sense and excitation terminals on each side share a node. Excitation electronics are outside this model.'
 };
 parts[id]=[entry.name,'',path,points];
}
const spsDirectMotors=[{"id":"singlePhaseMotor","name":"single-phase motor · on/off model","category":"Motors","prefix":"M","terminals":["U1","U2","PE"],"kind":"motor","phasePairs":[["U1","U2"]]},{"id":"threePhaseMotor","name":"three-phase motor · on/off model","category":"Motors","prefix":"M","terminals":["U1","V1","W1","PE"],"kind":"motor","phasePairs":[["U1","V1"],["V1","W1"],["W1","U1"]]}];
for(const entry of spsDirectMotors){
 const id='sps:'+entry.id,three=entry.phasePairs.length===3;
 const points=three?[[-60,-20],[-60,0],[-60,20],[0,60]]:[[-60,-20],[-60,20],[0,60]];
 const path='M -60 -20 H -24 M -60 20 H -24 M 0 32 V 60'+(three?' M -60 0 H -32':'');
 sourceParts[id]={
   source:'AdigunSPs',revision:'5c5426cc350900e8fae6dc468343de4f4e9b5781',discipline:'Electrical',
   category:entry.category,family:three?'Three-phase motors':'Single-phase motors',model:entry.name,short:three?'Motor 3~':'Motor 1~',
   prefix:entry.prefix,modelId:'sps-direct-motor',phaseCount:three?3:2,pins:entry.terminals,
   terminals:entry.terminals.map(id=>({id,label:id,kind:'power',direction:'input'})),
   circles:[[0,0,32]],labels:[['M',0,-3],[three?'3~':'1~',0,15],...points.map(([x,y],i)=>[entry.terminals[i],x===0?17:x+12,y-6])],
   previewBounds:'-74 -46 122 115',documentation:'Ideal motor energized state with a complete AC supply. PE is a separate bonding terminal.'
 };
 parts[id]=[entry.name,'',path,points];
}
{
 const entry={"name":"three-pole contactor · 24 V DC coil","category":"Contactors and relays","prefix":"K","terminals":["1L1","2T1","3L2","4T2","5L3","6T3","A1","A2","13","14","21","22"],"kind":"contactor","mainPairs":[["1L1","2T1"],["3L2","4T2"],["5L3","6T3"]],"coil":["A1","A2"],"auxNOPair":["13","14"],"auxNCPair":["21","22"]},id='sps:contactor3P';
 const contacts=[...entry.mainPairs,entry.auxNOPair,entry.auxNCPair],points=[];
 const index=pin=>entry.terminals.indexOf(pin);
 const rows=[-60,-40,-20,0,20];
 contacts.forEach(([a,b],i)=>{points[index(a)]=[-60,rows[i]];points[index(b)]=[60,rows[i]]});
 points[index('A1')]=[-60,60];points[index('A2')]=[60,60];
 const paths=[false,true].map(active=>rows.map((y,i)=>{
   const closed=i===4?!active:active;
   return `M -60 ${y} H -24 M 24 ${y} H 60 M -24 ${y} L ${closed?24:15} ${closed?y:y-9}`;
 }).join(' ')+' M -60 60 H -22 M -22 49 H 22 V 71 H -22 Z M 22 60 H 60');
 sourceParts[id]={
   source:'AdigunSPs',revision:'5c5426cc350900e8fae6dc468343de4f4e9b5781',discipline:'Electrical',
   category:entry.category,family:'Three-pole contactors',model:entry.name,short:'Contactor 3P',prefix:entry.prefix,
   modelId:'sps-wired-contactor',pins:entry.terminals,terminals:entry.terminals.map(id=>({id,label:id})),
   coilTerminals:entry.coil,coilSupply:{minimumVoltageV:24,maximumVoltageV:24},
   switchedContacts:{released:[entry.auxNCPair.map(index)],energized:contacts.slice(0,4).map(pair=>pair.map(index))},
   energizedPath:paths[1],labels:points.map(([x,y],i)=>[entry.terminals[i],x*.8,y-6]),
   fields:{marking:{type:'string',default:'',maximumLength:40}},previewBounds:'-74 -79 148 159',
   documentation:'A1/A2 energize the coil at 24 V DC. The main poles and NO auxiliary close, while the NC auxiliary opens.'
 };
 parts[id]=[entry.name,'24 V DC',paths[0],points];
}
{
 const entry={"name":"overload relay · NC trip contact simulation","category":"Protection","prefix":"F","terminals":["95","96"],"kind":"overload-contact","normallyClosed":true},id='sps:overloadNC';
 const base='M -60 0 H -24 M 24 0 H 60';
 const switchingPaths=[base+' M -24 0 H 24',base+' M -24 0 L 17 -14'];
 sourceParts[id]={
   source:'AdigunSPs',revision:'5c5426cc350900e8fae6dc468343de4f4e9b5781',discipline:'Electrical',
   category:entry.category,family:'Overload contacts',model:entry.name,short:'Overload NC',prefix:entry.prefix,
   modelId:'ideal-terminal-block',pins:entry.terminals,terminals:entry.terminals.map(id=>({id,label:id})),
   wiring:[],switchingPaths,switchingSequence:[[[0,1]],[]],
   fields:{switchingStep:{type:'choice',default:'1',label:'Overload state',choices:{1:'Reset',2:'Tripped'}}},
   circles:[[-24,0,3,'currentColor'],[24,0,3,'currentColor']],
   labels:[['95',-47,14],['96',47,14],['OL',0,-25]],previewBounds:'-72 -39 144 70',
   documentation:'A manual trip opens the normally closed 95–96 contact. Reset restores continuity.'
 };
 parts[id]=[entry.name,'',switchingPaths[0],[[-60,0],[60,0]]];
 const lrdId='sps:schneider:lrd12';
 const lrdName='Schneider Electric TeSys LRD12 · NC trip contact';
 sourceParts[lrdId]={...sourceParts[id],manufacturer:'Schneider Electric',family:'TeSys LRD overload relays',
   model:lrdName,short:'LRD12',specifications:{'Order code':'LRD12','Adjustment range':'5.5–8 A',
     'Trip class':'10A','Auxiliary contacts':'1 NO + 1 NC','Rated operational voltage':'690 V AC','Impulse withstand':'6 kV'},
   evidence:[{title:'LRD12 product data sheet',url:'https://iportal.se.com/Contents/docs/SQD-LRD12_DATA%20SHEET.PDF'}],
   documentation:'Models the normally closed 95–96 trip contact with manual reset and trip. Motor current, thermal memory and the trip curve are outside this model.'
 };
 parts[lrdId]=[lrdName,'LRD12',switchingPaths[0],parts[id][3]];
}
const spsDigitalControls=[{"id":"genericPlc24v4di4do","name":"24 V DC PLC · 4 DI / 4 DO","category":"PLC controllers","prefix":"PLC","terminals":["L+","M","PE","I1","I2","I3","I4","Q1","Q2","Q3","Q4"],"kind":"plc","channels":{"inputs":["I1","I2","I3","I4"],"outputs":["Q1","Q2","Q3","Q4"]}},{"id":"digitalInputModule4","name":"digital input module · 4 channels","category":"PLC I/O modules","prefix":"DI","terminals":["M","I1","I2","I3","I4"],"kind":"digital-input-module","channels":{"inputs":["I1","I2","I3","I4"]}},{"id":"digitalOutputModule4","name":"digital output module · 4 channels","category":"PLC I/O modules","prefix":"DO","terminals":["L+","M","Q1","Q2","Q3","Q4"],"kind":"digital-output-module","channels":{"outputs":["Q1","Q2","Q3","Q4"]}}];
for(const entry of spsDigitalControls){
 const id='sps:'+entry.id,inputs=entry.channels.inputs??[],outputs=entry.channels.outputs??[];
 const power=entry.terminals.filter(pin=>!inputs.includes(pin)&&!outputs.includes(pin));
 const points=entry.terminals.map(pin=>inputs.includes(pin)?[-80,20*inputs.indexOf(pin)-20]:
   outputs.includes(pin)?[80,20*outputs.indexOf(pin)-20]:[(power.indexOf(pin)-1)*20,-80]);
 const path='M -54 -55 H 54 V 59 H -54 Z '+points.map(([x,y])=>
   y===-80?'M '+x+' '+y+' V -55':'M '+x+' '+y+' H '+Math.sign(x)*54).join(' ');
 sourceParts[id]={
   source:'AdigunSPs',revision:'5c5426cc350900e8fae6dc468343de4f4e9b5781',discipline:'PLC',
   category:entry.category,family:'24 V digital control',model:entry.name,short:entry.kind==='plc'?'PLC 4DI/4DO':inputs.length?'4 DI':'4 DO',
   prefix:entry.prefix,modelId:'sps-digital-control',pins:entry.terminals,
   terminals:entry.terminals.map(id=>({id,label:id,kind:power.includes(id)?'power':'signal',direction:outputs.includes(id)?'output':'input'})),
   digitalInputs:inputs,digitalOutputs:outputs,
   fields:Object.fromEntries(outputs.map(pin=>['force'+pin,{type:'choice',default:'false',label:'Force '+pin,choices:{false:'Off',true:'On'}}])),
   labels:points.map(([x,y],i)=>[entry.terminals[i],y===-80?x:x*.86,y===-80?y-8:y-4]),
   previewBounds:'-92 -99 184 169',documentation:'Reads 24 V inputs relative to M. Forced outputs connect to L+ through ideal contacts. PLC program execution is outside this component model.'
 };
 parts[id]=[entry.name,'24 V DC',path,points];
}
const spsAnalogModules=[{"id":"analogInputModule2","name":"analog input module · 2 channels","category":"PLC I/O modules","prefix":"AI","terminals":["MANA","AI1+","AI1−","AI2+","AI2−"],"kind":"analog-input-module","channels":{"analogInputs":["AI1","AI2"]}},{"id":"analogOutputModule2","name":"analog output module · 2 channels","category":"PLC I/O modules","prefix":"AO","terminals":["MANA","AQ1+","AQ1−","AQ2+","AQ2−"],"kind":"analog-output-module","channels":{"analogOutputs":["AQ1","AQ2"]}}];
for(const entry of spsAnalogModules){
 const id='sps:'+entry.id,output=entry.kind==='analog-output-module';
 const channels=entry.channels.analogOutputs??entry.channels.analogInputs;
 const side=output?1:-1;
 const points=[[0,-80],...channels.flatMap((_,i)=>[[side*80,(i*2-1)*20],[side*80,i*40]])];
 const path='M -48 -53 H 48 V 55 H -48 Z M 0 -80 V -53 '+points.slice(1).map(([x,y])=>
   'M '+x+' '+y+' H '+side*48).join(' ');
 sourceParts[id]={
   source:'AdigunSPs',revision:'5c5426cc350900e8fae6dc468343de4f4e9b5781',discipline:'PLC',
   category:entry.category,family:'Analog I/O',model:entry.name,short:output?'2 AO':'2 AI',prefix:entry.prefix,
   modelId:output?'sps-analog-output-module':'sps-analog-input-module',analogChannels:channels,pins:entry.terminals,
   terminals:entry.terminals.map((id,i)=>({id,label:id,kind:'signal',direction:i===0?'bidirectional':output?'output':'input'})),
   fields:output?Object.fromEntries(channels.map(channel=>[channel,{type:'number',default:0,label:channel+' voltage (V)'}])):{},
   labels:[...[output?'AO':'AI'].map(label=>[label,0,0]),...points.map(([x,y],i)=>[entry.terminals[i],x*.85+(x===0?22:0),y-5])],
   previewBounds:'-94 -95 188 162',documentation:'Ideal differential voltage channels. MANA is available as a separate analog reference terminal.'
 };
 parts[id]=[entry.name,'',path,points];
}
const diagramFamilies=[
 generalStencilFamily,generalTextFamily,processBarFamily,processStepFamily,...stencilFamilies,strokeStencilFamily,sketchFamily,
 ...[...ibmFamilies,ibmBoxFamily,ibmGroupFamily,...ibmCompositeFamilies].map(f=>({...f,namespace:'ibm',discipline:'Cloud',category:'IBM Cloud',manufacturer:'IBM',prefix:'IBM'})),
 ...[...salesforceFamilies,salesforceComponentFamily].map(f=>({...f,namespace:'salesforce',discipline:'Cloud',category:'Salesforce',manufacturer:'Salesforce',prefix:'CRM'})),
 {...sitemapFamily,namespace:'sitemap',discipline:'Web design',category:'Sitemap',manufacturer:'',prefix:'WEB',package:'Sitemap diagram'},
 ...kubernetesFamilies.map(f=>({...f,namespace:'kubernetes',discipline:'Cloud',category:'Kubernetes',manufacturer:'',prefix:'K8S',package:'Kubernetes diagram'})),
 ...veeamFamilies.map(f=>({...f,namespace:'veeam',discipline:'IT infrastructure',category:'Veeam',manufacturer:'Veeam',prefix:'IT',package:'IT infrastructure diagram',fitLongSide:true})),
 ...[...networkFamilies,networkTopologyFamily].map(f=>({...f,namespace:'network',discipline:'Networking',category:'Network diagrams',manufacturer:'',prefix:'NET'})),
 ...rackFamilies.map(f=>({...f,namespace:'rack',discipline:'IT infrastructure',category:'Rack equipment',manufacturer:f.slug==='general'?'':f.name,prefix:'RACK',package:'Rack diagram',fitLongSide:true})),
 ...openStackFamilies.map(f=>({...f,namespace:'openstack',discipline:'Cloud',category:'OpenStack',manufacturer:'OpenInfra Foundation',prefix:'CLD'})),
 ...officeFamilies.map(f=>({...f,namespace:'office',discipline:'IT infrastructure',category:'Microsoft Office',manufacturer:'Microsoft',prefix:'IT',package:'IT infrastructure diagram'})),
 ...[...googleCloudFamilies,...googleCloudCardFamilies].map(f=>({...f,discipline:'Cloud',category:f.namespace==='gcp2'?'Google Cloud 2':'Google Cloud',manufacturer:'Google',prefix:'GCP'})),
 ...citrixFamilies.map(f=>({...f,namespace:'citrix',discipline:'Networking',category:'Citrix',manufacturer:'Citrix',prefix:'NET'})),
 ...[...bpmnCoreFamilies,...bpmnTaskFamilies,...bpmnContainerFamilies,...bpmnChoreographyFamilies,...bpmnPoolFamilies].map(f=>({...f,namespace:'bpmn',discipline:'Business process modeling',category:'BPMN',
   manufacturer:'Object Management Group',prefix:'BPMN',package:'Business process diagram'})),
 ...archimateFamilies.map(({version,layer,rows})=>({
   namespace:'archimate'+version,slug:layer,name:layer[0].toUpperCase()+layer.slice(1),
   discipline:'Enterprise architecture',category:({2:'ArchiMate 2.1',3:'ArchiMate 3.2',4:'ArchiMate 4'})[version],
   manufacturer:'The Open Group',prefix:'ARCH',package:'Architecture diagram',
   rows:rows.map(([key,name,keywords,label,width,height,fields,artwork])=>
     [key,name,keywords,null,null,width,height,[[.5,0],[1,.5],[.5,1],[0,.5]],fields,artwork,null,null,label])
 })),
 {namespace:'sysml',slug:'model-elements',name:'Model Elements',discipline:'Engineering',category:'SysML',
  manufacturer:'',prefix:'NOTE',package:'SysML model',rows:sysmlNoteRows},
 entityShapeFamily,entityTableFamily,miscTableFamily,miscImageFamily,umlStructureFamily,umlBehaviorFamily,dataFlowFamily,...sapAreaFamilies,...sapServiceFamilies,sapGenericFamily,...sapLabelFamilies,sapWorkzoneFamily,sapWorkzoneCellFamily,sapTextFamily,sapLegendFamily,sapComponentFrameFamily,sapSolutionFamily,sapEssentialsFamily,sapBrandMarkFamily,sapClientFamily,sapProtocolBadgeFamily,sapProtocolLayoutFamily,atlassianControlFamily,atlassianStatusFamily,atlassianCompositeFamily,...atlassianIconFamilies,atlassianLogoFamily,atlassianSelectFamily,atlassianMessageFamily,atlassianFormDetailFamily,atlassianTableFamily,atlassianLegacyFamily,atlassianIssueFamily,bootstrapControlFamily,bootstrapLayoutFamily,bootstrapFormFamily,bootstrapInputFamily,bootstrapNavigationFamily,bootstrapPageLayoutFamily,bootstrapExtraFamily,
 ...[...mockupArtworkFamilies,mockupNavigationFamily,mockupFormFamily,mockupFormattingFamily,mockupProgressFamily,mockupRatingFamily,mockupRulerFamily,mockupTableFamily,mockupPinFamily,mockupChoiceFamily,mockupWidgetFamily,mockupInputFamily,...mockupTabFamilies,mockupGroupFamily,mockupDialogFamily,mockupVideoFamily,mockupPageFamily,mockupScrollbarFamily,mockupStepsFamily,mockupMapFamily,mockupChartFamily,mockupPointChartFamily,mockupGanttFamily,mockupSeriesChartFamily,mockupMarkupFamily,mockupCalloutFamily,...mockupTextFamilies,...mockupButtonFamilies,mockupIndicatorFamily,mockupMobileChoiceFamily,mobileFieldFamily,mobileListFamily,mobileToggleFamily,mobileDialogFamily,mobileProgressFamily,mobileMediaFamily,mobileScreenFamily,mobileBarFamily,mobileLocationFamily,mobileIconFamily,mobilePinFamily,mobileButtonGroupFamily,mobileBackgroundFamily,mobileFrameFamily,mobileKeyboardFamily,...iosUtilityFamilies,iosDeviceFrameFamily,iosWidgetFamily,iosBasicControlFamily,iosStatusFamily,iosSegmentedFamily,iosSearchFamily,iosMessageFamily,iosKeyboardFamily,iosIconFamily,androidNavigationFamily,androidDeviceFamily,androidControlFamily,androidSelectionFamily,androidProgressFamily,...androidMenuFamilies,androidActionBarFamily,androidSpinnerFamily,androidFinalControlFamily,androidWidgetFamily,androidDetailFamily].map(f=>({...f,namespace:'mockup',discipline:'Design',category:'Mockups',
  manufacturer:'',prefix:'UI',package:'Interface mockup'})),
 ...dynamics365Families.map(f=>({...f,namespace:'dynamics365',discipline:'IT infrastructure',category:'Dynamics 365',
  manufacturer:'Microsoft',prefix:'D365',package:'Application diagram'})),
 ...cumulusFamilies.map(f=>({...f,namespace:'cumulus',discipline:'Networking',category:'Cumulus',manufacturer:'Cumulus Networks',prefix:'CM'})),
 ...alliedTelesisFamilies.map(f=>({...f,namespace:'allied-telesis',discipline:'Networking',category:'Allied Telesis',
   manufacturer:'Allied Telesis',prefix:'NET',rows:f.rows.map(([key,name,keywords,width,height,anchors,image])=>
     [key,name,keywords,null,null,width,height,anchors,[],null,null,image])})),
 ...[{slug:'security',name:'Security Icons',rows:securityIcons},...ciscoSafeFamilies].map(f=>({...f,namespace:'cisco-safe',discipline:'Cybersecurity',category:'Cisco SAFE'})),
 ...ciscoNetworkingFamilies.map(f=>({...f,namespace:'cisco',discipline:'Networking',category:'Cisco'})),
 {slug:'cloud',name:'Services',namespace:'alibaba',discipline:'Cloud',category:'Alibaba Cloud',manufacturer:'Alibaba Cloud',prefix:'CLD',rows:alibabaCloudRows},
 ...[...aws17Families,...aws17Infrastructure,...aws17Tools,...aws17Operations,...aws17Platform].map(f=>({...f,namespace:'aws17',discipline:'Cloud',category:'AWS17',manufacturer:'Amazon Web Services',prefix:'AWS'})),
 ...azureFamilies.map(f=>({...f,namespace:'azure',discipline:'Cloud',category:'Microsoft Azure',
   manufacturer:'Microsoft',prefix:'AZ',revision:'e8bc1b9d230a6b411371b996d92d0394957fc632'})),
 ...microsoftCaeFamilies.map(f=>({...f,namespace:'cae',discipline:'Cloud',category:'Microsoft Cloud and Enterprise',
   manufacturer:'Microsoft',prefix:'CAE',revision:'e8bc1b9d230a6b411371b996d92d0394957fc632'}))
];
for(const family of [...diagramFamilies,csvTableFamily,sqlTableFamily])for(const [key,name,keywords,,,width,height,anchors,palette,artwork,gradient,image,label] of family.rows){
 const id='drawsheet:'+family.namespace+'-'+family.slug+':'+key;
 if(new Set(anchors.map(anchor=>anchor.join(','))).size!==anchors.length)throw Error('Repeated logical anchors: '+id);
 let scale=family.hidden?1:Math.max(family.minScale??0,120/(family.fitLongSide?Math.max(width,height):Math.min(width,height)));
 let pinPoints;
 while(true){
   pinPoints=anchors.map(([x,y])=>[Math.round((x-.5)*width*scale/20)*20,Math.round((y-.5)*height*scale/20)*20]);
   if(new Set(pinPoints.map(point=>point.join(','))).size===anchors.length)break;
   scale*=1.15;
 }
 const colors=Object.fromEntries(palette);
 const fields=Object.fromEntries(palette.map(([key,value])=>[key,{type:'string',default:value,maximumLength:32,...family.fieldOptions?.[key]}]));
 const inlineLabel=Boolean(label&&!image&&!artwork.length);
 const symbolArtwork=inlineLabel?[
   ['rect',{width,height,fill:'transparent',stroke:'none'}],
   ['text',{x:width/2,y:height/2,'text-anchor':'middle','dominant-baseline':'central','font-size':Math.max(3,18/scale),fill:'currentColor'},{field:'Caption'}]
 ]:artwork;
 sourceParts[id]={
   source:'AdigunDrawSheet',revision:family.revision??'986aa7e70908670d5ef85be11cba886088572b41',
   discipline:family.discipline,category:family.category,family:family.name,
   model:name,short:name.length<=14?name:name.split(/\s+/).map(word=>word[0]).join(''),
   manufacturer:family.manufacturer??'Cisco',prefix:family.prefix||(family.discipline==='Networking'?'NET':'SEC'),package:family.package??(family.discipline==='Cloud'?'Cloud diagram':'Network diagram'),
   pins:anchors.map((_,index)=>'Connection '+(index+1)),logical:true,keywords,
   libraryAliasOf:family.hidden?key:undefined,colors,fields,inlineLabel,artwork:symbolArtwork,renderArtwork:family.renderArtwork?.[key],gradient,image:image?{href:image,width,height}:undefined,transform:'scale('+scale+') translate('+(-width/2)+' '+(-height/2)+')',
   previewBounds:[-width*scale/2-2,-height*scale/2-2,width*scale+4,height*scale+4].join(' ')
 };
 parts[id]=[name,label??'','',pinPoints];
}
const wagoRailTerminals=[...mappedWagoTerminals,...throughWagoTerminals.map(row=>({
 ...row,topology:row.positions.length===1?'common':'isolated-levels',through:true,
 levelCount:row.positions.length,clampCount:row.positions.reduce((total,count)=>total+count,0),
 mounting:row.mounting??'DIN rail',connectionTechnology:row.connectionTechnology??'Push-in CAGE CLAMP'
}))];
for(const entry of wagoRailTerminals){
 const orderCode=entry.orderCode.replaceAll('/','_'),id='eplan:wago-'+orderCode;
 const common=entry.topology==='common';
 const levels=entry.positions??Array(entry.levelCount).fill(entry.clampCount/entry.levelCount);
 const terminals=[],points=[],groups=[],labels=[],paths=[];
 const top=-Math.floor(levels.length/2)*100,bottom=top+(levels.length-1)*100;
 paths.push('M -42 '+(top-43)+' H 42 V '+(bottom+43)+' H -42 Z');
 if(common&&levels.length>1)paths.push('M 0 '+top+' V '+bottom);
 levels.forEach((count,deck)=>{
   const y=top+deck*100,group=[];
   const pin=(label,x,pinY,name)=>{
     group.push(points.length);points.push([x,pinY]);labels.push([label,x,pinY-6]);
     terminals.push({id:label,label,name,kind:'power',direction:'bidirectional'});
   };
   paths.push('M -29 '+y+' H 29');
   for(let position=0;position<count;position++){
     const split=Math.ceil(count/2),left=position<split,side=left?-1:1;
     const rank=left?position:position-split;
     const sideCount=left?split:count-split;
     const pinY=y+(rank-Math.floor(sideCount/2))*20;
     const label=(levels.length>1?'L'+(deck+1)+'-':'')+(position+1);
     pin(label,side*60,pinY,'Clamping position '+label);
     paths.push('M '+side*60+' '+pinY+' H '+side*29+' V '+y);
   }
   if(entry.groundedLevel===deck){
     pin('PE',0,y+40,'Grounding foot');
     paths.push('M 0 '+y+' V '+(y+40)+' M -9 '+(y+24)+' H 9 M -6 '+(y+28)+' H 6 M -3 '+(y+32)+' H 3');
   }
   groups.push(group);
 });
 const name='WAGO '+entry.orderCode+' · '+(entry.through?'Through terminal block':common?'Commoned terminal block':'Isolated terminal block');
 sourceParts[id]={
   source:'adigunEplanAI',revision:'08de2baef08e1284926c29277797a1ce6fe83ec3',discipline:'Electrical',
   category:'Terminal Blocks',family:entry.through?'Through rail terminals':common?'Commoned rail terminals':'Isolated rail terminals',
   manufacturer:'WAGO',model:name,orderCode:entry.orderCode,short:entry.orderCode,prefix:'X',modelId:'ideal-terminal-block',
   pins:terminals.map(pin=>pin.id),terminals,wiring:common?[groups.flat()]:groups,
   fields:{marking:{type:'string',default:'',maximumLength:40}},
   specifications:{'Clamp connections':entry.clampCount,Levels:entry.levelCount,Mounting:entry.mounting,
     Technology:entry.connectionTechnology,Finish:entry.finish,'Width (mm)':entry.widthMm,
     'Height (mm)':entry.heightMm,'Depth (mm)':entry.depthMm,'Cross section (mm²)':entry.nominalCrossSectionMm2,
     ...(entry.ratingPage||entry.through?{'Rated voltage (V)':entry.nominalVoltage,'Rated current (A)':entry.ratedCurrent,...(entry.ratingStandard?{Standard:entry.ratingStandard}:{})}:{}),
     'Datasheet revision':entry.revision,'Datasheet':entry.datasheet??'https://wago.priintcloud.com/datasheets/'+orderCode+'/en'},
   labels,previewBounds:'-77 '+(top-52)+' 154 '+(bottom-top+104),
   documentation:common?'All clamping positions share one potential.':'Each level is a separate electrical potential.'
 };
 parts[id]=[name,entry.orderCode,paths.join(' '),points];
}
for(const entry of [...wagoPcbTerminals,...stackableWagoPcbTerminals]){
 const orderCode=entry.orderCode.replaceAll('/','_'),id='eplan:wago-'+orderCode;
 const series=entry.orderCode.split('-')[0],padCount=entry.solderPinsPerPole??1;
 const pitch=40*padCount;
 const first=-Math.floor(entry.poles/2)*pitch,last=first+(entry.poles-1)*pitch;
 const margin=padCount>1?20*(padCount-1)+15:20;
 const left=first-margin,right=last+margin;
 const terminals=[],points=[],groups=[],labels=[],paths=['M '+left+' -29 H '+right+' V 29 H '+left+' Z'];
 for(let pole=0;pole<entry.poles;pole++){
   const number=pole+1,x=first+pole*pitch,group=[];
   const pin=(label,name,px,y)=>{
     group.push(points.length);points.push([px,y]);labels.push([label,px,y+(y<0?-7:13)]);
     terminals.push({id:label,label,name,kind:'power',direction:'bidirectional'});
   };
   pin('W'+number,'Wire clamp '+number,x,-60);
   paths.push('M '+x+' -60 V 13');
   for(let pad=0;pad<padCount;pad++){
     const position=padCount>1?number+'.'+(pad+1):String(number);
     const padX=x+(2*pad-padCount+1)*20;
     pin('P'+position,'PCB solder terminal '+position,padX,60);
     paths.push('M '+x+' 13 H '+padX+' V 60');
   }
   groups.push(group);
 }
 const name='WAGO '+entry.orderCode+' · '+(entry.mounting==='SMD'?'SMD':'Through-hole')+' PCB terminal';
 const dimensions=[['Body width',entry.bodyWidthMm],['Body depth',entry.bodyDepthMm],['Height above board',entry.bodyHeightAboveBoardMm],
   ['Pad pitch',entry.padPitchMm],['Pad row spacing',entry.padRowSpacingMm],['Drilled hole diameter',entry.drilledHoleDiameterMm],
   ['Alternate pad pitch',entry.alternatePadPitchMm],['Pad width',entry.padWidthMm],['Pad length',entry.padLengthMm],['Solder pin length',entry.solderPinLengthMm]];
 sourceParts[id]={
   source:'adigunEplanAI',revision:'08de2baef08e1284926c29277797a1ce6fe83ec3',discipline:'Electrical',category:'Terminal Blocks',
   family:'WAGO '+series+' PCB terminals',manufacturer:'WAGO',model:name,orderCode:entry.orderCode,short:entry.orderCode,prefix:'X',modelId:'ideal-terminal-block',
   pins:terminals.map(pin=>pin.id),terminals,wiring:groups,fields:{marking:{type:'string',default:'',maximumLength:40}},
   specifications:{Poles:entry.poles,'Solder terminals per pole':padCount,Technology:entry.connectionTechnology??'Push-in CAGE CLAMP',
     'Rated voltage':{value:entry.nominalVoltage,unit:'V'},'Rated current':{value:entry.ratedCurrent,unit:'A'},
     'Nominal conductor area':{value:entry.nominalCrossSectionMm2,unit:'mm²'},
     ...Object.fromEntries(dimensions.filter(([,value])=>value!==undefined).map(([key,value])=>[key,{value,unit:'mm'}])),
     ...(entry.pcbPadOffsetsMm?{'PCB pad offsets (mm)':entry.pcbPadOffsetsMm.map(([x,y])=>x+', '+y).join(' · ')}:{}),
     Finish:entry.finish,'Datasheet revision':entry.revision,Datasheet:entry.datasheet??'https://wago.priintcloud.com/datasheets/'+orderCode+'/en'},
   labels,previewBounds:(left-12)+' -80 '+(right-left+24)+' 160',
   documentation:'Each wire clamp shares continuity with its corresponding solder terminals. Different poles are isolated.'
 };
 parts[id]=[name,entry.orderCode,paths.join(' '),points];
}
for(const entry of [...wagoWinstaConnectors,...eplanWagoMcsConnectors]){
 const id='eplan:wago-'+entry.orderCode.replaceAll('/','_');
 const mcs=entry.poles!==undefined,seriesCode=entry.orderCode.split('-')[0];
 const series=mcs?'WAGO '+seriesCode:entry.orderCode.startsWith('890-')?'WINSTA MINI':'WINSTA MIDI';
 const twoRow=seriesCode==='713';
 const markings=entry.markings??Array.from({length:entry.poles},(_,i)=>twoRow?
   (i<entry.poles/2?'A':'B')+(i%(entry.poles/2)+1):String(i+1));
 const solder=mcs&&entry.mount!=='wire';
 const terminations=entry.solderPinsPerPole??entry.clampsPerPole??1;
 const pitch=terminations===3?120:60;
 const side=entry.gender==='plug'?1:-1;
 const points=[],terminals=[],wiring=[],labels=[];
 const top=-Math.floor(markings.length/2)*pitch,bottom=top+(markings.length-1)*pitch;
 const paths=['M -40 '+(top-31)+' H 40 V '+(bottom+31)+' H -40 Z'];
 markings.forEach((mark,index)=>{
   const y=top+index*pitch,group=[];
   const pin=(id,label,name,x,py)=>{
     group.push(points.length);points.push([x,py]);labels.push([label,x,py-6]);
     terminals.push({id,label,name,kind:'power',direction:'bidirectional'});
   };
   pin('contact-'+(index+1),mark,'Mating contact '+mark,side*60,y);
   paths.push('M '+side*60+' '+y+' H '+(-side*29));
   for(let clamp=0;clamp<terminations;clamp++){
     const py=y+(2*clamp-terminations+1)*20;
     const name=solder?'PCB solder pin':'wire clamp';
     pin((solder?'solder-':'clamp-')+(index+1)+'-'+(clamp+1),mark+'·'+(clamp+1),mark+' '+name+' '+(clamp+1),-side*60,py);
     paths.push('M '+(-side*60)+' '+py+' H '+(-side*29)+' V '+y);
   }
   wiring.push(group);
 });
 const name='WAGO '+entry.orderCode+' · '+(mcs?entry.kind:series+' '+entry.gender);
 sourceParts[id]={
   source:'adigunEplanAI',revision:'08de2baef08e1284926c29277797a1ce6fe83ec3',discipline:'Electrical',
   category:mcs?'PCB connectors':'Installation connectors',family:series+' '+entry.gender,manufacturer:'WAGO',model:name,orderCode:entry.orderCode,short:entry.orderCode,
   prefix:'X',modelId:'ideal-terminal-block',pins:terminals.map(pin=>pin.id),terminals,wiring,
   fields:{marking:{type:'string',default:'',maximumLength:40},comment:{type:'string',default:'',maximumLength:160}},
   specifications:{Series:series,Style:entry.gender,'Pole markings':markings.join(' / '),
     [solder?'Solder pins per pole':'Clamps per pole']:terminations,
     ...(entry.coding?{Coding:entry.coding}:{}),...(mcs?{Mounting:entry.mount,'Pin pitch (mm)':entry.pitchMm}:{}),
     ...(entry.nominalVoltage?{'Rated voltage':{value:entry.nominalVoltage,unit:'V'},'Rated current':{value:entry.ratedCurrent,unit:'A'}}:{}),
     ...(entry.connectionTechnology?{Technology:entry.connectionTechnology}:{}),...(entry.finish?{Finish:entry.finish}:{}),
     'Width (mm)':entry.widthMm,'Height (mm)':entry.heightMm,'Depth (mm)':entry.depthMm,
     'Datasheet revision':entry.revision,Datasheet:entry.datasheet??'https://wago.priintcloud.com/datasheets/'+entry.orderCode.replaceAll('/','_')+'/en'},
   labels,previewBounds:'-78 '+(top-43)+' 156 '+(bottom-top+82),
   documentation:'Each mating contact shares continuity with its matching '+(solder?'solder pins':'wire clamps')+'. Separate poles remain isolated.'
 };
 parts[id]=[name,entry.orderCode,paths.join(' '),points];
}
for(const entry of eplanWagoCables){
 const order=entry.orderCode.replaceAll('/','_'),id='eplan:wago-'+order;
 const free=entry.termination?entry.termination.endsWith('-free'):/\/1/.test(entry.orderCode);
 const start=entry.leftEnd??(entry.termination==='plug-free'?'Plug':'Socket');
 const end=entry.rightEnd??(free?'Free leads':'Plug');
 const name='WAGO '+entry.orderCode+' · '+(entry.productKind??'WINSTA '+entry.series)+' · '+entry.lengthM+' m';
 const terminals=[],points=[],wiring=[],labels=[],paths=[];
 const top=-Math.floor(entry.markings.length/2)*40,bottom=top+(entry.markings.length-1)*40;
 const housing=(left,right)=>'M '+left+' '+(top-16)+' H '+right+' V '+(bottom+16)+' H '+left+' Z';
 paths.push(housing(-52,-36));
 if(end!=='Free leads'&&end!=='free leads')paths.push(housing(36,52));
 entry.markings.forEach((mark,index)=>{
   const y=top+index*40,color=entry.conductorColors?.[index];
   wiring.push([points.length,points.length+1]);
   terminals.push({id:'a'+index,label:'A '+mark,name:start+' '+mark},
     {id:'b'+index,label:'B '+mark,name:color?end+' '+mark+' · '+color:end+' '+mark});
   points.push([-80,y],[80,y]);labels.push(['A '+mark,-69,y-7],['B '+mark,69,y-7]);
   paths.push('M -80 '+y+' H 80');
 });
 sourceParts[id]={
   source:'adigunEplanAI',revision:'08de2baef08e1284926c29277797a1ce6fe83ec3',discipline:'Electrical',
   category:'Wiring & Cables',family:entry.productKind??'WINSTA '+entry.series+' cables',
   manufacturer:'WAGO',model:name,orderCode:entry.orderCode,short:entry.orderCode,prefix:'W',modelId:'ideal-terminal-block',
   pins:terminals.map(pin=>pin.id),terminals,wiring,labels,fields:{marking:{type:'string',default:'',maximumLength:40}},
   specifications:{'End A':start,'End B':end,'Cable length':{value:entry.lengthM,unit:'m'},Conductors:entry.markings.join(' / '),
     ...(entry.coding?{Coding:entry.coding,'Cable type':entry.cableType}:{}),
     ...(entry.conductorPreparation?{'Conductor preparation':entry.conductorPreparation}:{}),
     ...(entry.conductorColors?{'Conductor colors':entry.markings.map((mark,i)=>mark+': '+entry.conductorColors[i]).join(' · ')}:{}),
     ...(entry.ratedCurrent?{'Rated current':{value:entry.ratedCurrent,unit:'A'},'Rated voltage':{value:entry.nominalVoltage,unit:'V'}}:{}),
     'Datasheet revision':entry.revision,Datasheet:'https://wago.priintcloud.com/datasheets/'+order+'/en'},
   previewBounds:'-100 '+(top-27)+' 200 '+(bottom-top+54),
   documentation:'Each conductor connects its documented A and B terminals. Adjacent conductors remain isolated.'
 };
 parts[id]=[name,entry.orderCode,paths.join(' '),points];
}
for(const entry of eplanWagoRelays){
 const order=entry.orderCode.replaceAll('/','_'),id='eplan:wago-'+order;
 const pins=['A1','A2'],points=[[-80,-20],[-80,20]];
 const released=[],energized=[],paths=['M -80 -20 H -51 V -12 M -80 20 H -51 V 12 M -64 -12 H -38 V 12 H -64 Z'];
 const contactPaths={released:'',energized:''};
 entry.contactSets.forEach(([common,nc,no],index)=>{
   const y=20+index*80,first=pins.length;
   pins.push(common,no);points.push([80,y],[80,y+20]);
   paths.push('M 10 '+y+' H 80 M 38 '+(y+20)+' H 80');
   energized.push([first,first+1]);
   contactPaths.energized+=' M 10 '+y+' L 38 '+(y+20);
   if(nc){
     pins.push(nc);points.push([80,y-20]);released.push([first,first+2]);
     paths.push('M 38 '+(y-20)+' H 80');
   }
   contactPaths.released+=' M 10 '+y+' L '+(nc?38:31)+' '+(nc?y-20:y-12);
 });
 const name='WAGO '+entry.orderCode+' · '+entry.kind;
 const coilSupply={minimumVoltageV:entry.coilVoltage??entry.coilVoltageMin,maximumVoltageV:entry.coilVoltage??entry.coilVoltageMax};
 sourceParts[id]={
   source:'adigunEplanAI',revision:'08de2baef08e1284926c29277797a1ce6fe83ec3',discipline:'Electrical',
   category:'Relays',family:'WAGO '+entry.kind,manufacturer:'WAGO',model:name,orderCode:entry.orderCode,short:entry.orderCode,
   prefix:'K',modelId:'eplan-wired-relay',pins,terminals:pins.map(id=>({id,label:id})),
   coilTerminals:['A1','A2'],coilSupply,coilMode:entry.coilSupply,
   switchedContacts:{released,energized},contactPaths,
   fields:{marking:{type:'string',default:'',maximumLength:40},comment:{type:'string',default:'',maximumLength:160}},
   specifications:{'Coil voltage':entry.coilVoltage?{value:entry.coilVoltage,unit:'V '+entry.coilSupply}:
       coilSupply.minimumVoltageV+'–'+coilSupply.maximumVoltageV+' V '+entry.coilSupply,
     'Limiting current':{value:entry.limitingCurrent,unit:'A'},Mounting:entry.mounting,'Width (mm)':entry.widthMm,
     'Height (mm)':entry.heightMm,'Depth (mm)':entry.depthMm,'Datasheet revision':entry.revision,
     Datasheet:'https://wago.priintcloud.com/datasheets/'+order+'/en'},
   labels:points.map(([x,y],i)=>[pins[i],x*.87,y-5]),previewBounds:'-96 -39 192 '+(entry.contactSets.length===2?177:97),
   documentation:'A compatible AC or DC voltage at A1/A2 operates the simulated contact sets. Different poles remain isolated.'
 };
 parts[id]=[name,entry.orderCode,paths.join(' '),points];
}
for(const entry of eplanWagoBreakers){
 const order=entry.orderCode.replaceAll('/','_'),id='eplan:wago-'+order;
 const name='WAGO '+entry.orderCode+' · Single-channel electronic breaker';
 const names=['S2','VIN+','VIN+','GND','S1','VOUT+','VOUT+','GND'];
 const points=names.map((_,i)=>[i<4?-80:80,(i%4)*40-60]);
 const base='M -52 -78 H 52 V 78 H -52 Z '+points.map(([x,y])=>'M '+x+' '+y+' H '+Math.sign(x)*52).join(' ')+
   ' M -52 -20 H -38 V 20 H -52 M -38 0 H -22 M 52 -20 H 38 V 20 H 52 M 38 0 H 22 M -52 60 H 52';
 const switchingPaths=[base+' M -22 0 L 15 -15',base+' M -22 0 H 22'];
 sourceParts[id]={
   source:'adigunEplanAI',revision:'08de2baef08e1284926c29277797a1ce6fe83ec3',discipline:'Electrical',
   category:'Protection Devices',family:'WAGO electronic breakers',manufacturer:'WAGO',model:name,orderCode:entry.orderCode,short:entry.orderCode,
   prefix:'F',modelId:'ideal-terminal-block',pins:names.map((_,i)=>String(i+1)),
   terminals:names.map((name,i)=>({id:String(i+1),label:String(i+1),name})),
   wiring:[[1,2],[3,7],[5,6]],switchingSequence:[[],[[1,5]]],switchingPaths,
   fields:{switchingStep:{type:'choice',default:'1',label:'Simulated channel state',choices:{1:'Open / tripped',2:'Closed'}},
     marking:{type:'string',default:'',maximumLength:40},comment:{type:'string',default:'',maximumLength:160}},
   specifications:{'Nominal input':{value:entry.nominalInputVoltage,unit:'V DC'},
     'Input range':entry.minimumInputVoltage+'–'+entry.maximumInputVoltage+' V DC',
     'Current setting options':{value:entry.currentSettings.join(' / '),unit:'A'},
     Mounting:'DIN-35 rail','Width (mm)':entry.widthMm,'Height (mm)':entry.heightMm,'Depth (mm)':entry.depthMm,
     'Datasheet revision':entry.revision,Datasheet:'https://wago.priintcloud.com/datasheets/'+order+'/en'},
   labels:points.map(([x,y],i)=>[(i+1)+' '+names[i],x*.87,y-7]),previewBounds:'-106 -89 212 178',
   documentation:'Fixed internal links follow the terminal diagram. Properties manually switches the ideal output. Automatic tripping, S1 and S2 behavior are outside the model.'
 };
 parts[id]=[name,entry.orderCode,switchingPaths[0],points];
}
for(const entry of eplanWagoSupplies){
 const order=entry.orderCode.replaceAll('/','_'),id='eplan:wago-'+order;
 const name='WAGO '+entry.orderCode+' · AC/DC power supply';
 const sections=[['in',entry.inputs],['out',entry.outputs],['signal',entry.signals]];
 const terminals=sections.flatMap(([prefix,labels])=>labels.map((label,i)=>({id:prefix+(i+1),label,
   kind:prefix==='signal'?'signal':'power',direction:prefix==='in'?'input':'output'})));
 const points=terminals.map(({id},i)=>id.startsWith('in')?[-80,(i-Math.floor(entry.inputs.length/2))*20]:
   [80,(i-entry.inputs.length-Math.floor((entry.outputs.length+entry.signals.length)/2))*20]);
 const low=Math.min(...points.map(p=>p[1]))-20,high=Math.max(...points.map(p=>p[1]))+20;
 const path='M -52 '+low+' H 52 V '+high+' H -52 Z M -52 '+high+' L 52 '+low+
   ' M -41 -11 q 6 -10 12 0 t 12 0 M 17 12 H 37 M 17 18 H 37 '+
   points.map(([x,y])=>'M '+x+' '+y+' H '+Math.sign(x)*52).join(' ');
 const groups=['DC+','DC-'].map(label=>entry.outputs.flatMap((pin,i)=>pin===label?[i+entry.inputs.length]:[]));
 const ranges=[...entry.inputRange.matchAll(/([0-9]+) … ([0-9]+) V(AC|DC)/g)].map(([,min,max,mode])=>({min:Number(min),max:Number(max),dc:mode==='DC'}));
 sourceParts[id]={
   source:'adigunEplanAI',revision:'08de2baef08e1284926c29277797a1ce6fe83ec3',discipline:'Electrical',
   category:'Power Supplies',family:'WAGO AC/DC supplies',manufacturer:'WAGO',model:name,orderCode:entry.orderCode,short:entry.orderCode,prefix:'PS',
   modelId:'eplan-wired-supply',terminals,pins:terminals.map(pin=>pin.id),wiring:groups,
   supplyProfile:{inputs:entry.inputs.flatMap((label,i)=>label==='PE'?[]:[i]),outputs:groups,
     ranges,output:entry.nominalOutputVoltage},
   fields:{marking:{type:'string',default:'',maximumLength:40},outputEnabled:{type:'choice',default:'true',choices:{true:'Enabled',false:'Disabled'}}},
   specifications:{'Input range':entry.inputRange,'Nominal output':{value:entry.nominalOutputVoltage,unit:'V DC'},
     'Rated current':{value:entry.nominalOutputCurrent,unit:'A'},Mounting:entry.mounting,
     'Width (mm)':entry.widthMm,'Height (mm)':entry.heightMm,'Depth (mm)':entry.depthMm,
     'Datasheet revision':entry.revision,Datasheet:'https://wago.priintcloud.com/datasheets/'+order+'/en'},
   labels:points.map(([x,y],i)=>[terminals[i].label,x*.86,y-5]),previewBounds:'-101 '+(low-6)+' 202 '+(high-low+12),
   documentation:'Ideal nominal DC output from a compatible wired input. Status signals, current limiting and DC input on three-phase models are outside this simulation.'
 };
 parts[id]=[name,entry.nominalOutputVoltage+' V DC',path,points];
}
for(const entry of eplanWagoDigitalIo){
 const order=entry.orderCode.replaceAll('/','_'),baseId='wago-'+order,input=entry.direction==='DI';
 const id='eplan:'+baseId+(eplanParts.some(part=>part.id===baseId)?':io':'');
 const channels=Array.from({length:entry.channels},(_,i)=>entry.direction+(i+1));
 const rows=Array.from({length:entry.channels/2},(_,i)=>channels.slice(i*2,i*2+2));
 const ribbon=entry.connectionTechnology==='DIN 41651 20-pole connector';
 const railNames=entry.fieldSupplyTerminals?[['24V-L','24V-R'],['0V-L','0V-R']]:
   ribbon?[['24V-17','24V-19','24V-21'],['0V-18','0V-20','0V-22']]:[];
 if(entry.fieldSupplyTerminals)rows.splice(1,0,...railNames);
 if(ribbon)rows.push(...railNames[0].map((pin,i)=>[pin,railNames[1][i]]));
 const pins=rows.flat(),points=rows.flatMap((_,i)=>[[-80,(i-Math.floor(rows.length/2))*20],[80,(i-Math.floor(rows.length/2))*20]]);
 const top=points[0][1]-15,bottom=points.at(-1)[1]+15;
 const path='M -50 '+top+' H 50 V '+bottom+' H -50 Z '+points.map(([x,y])=>'M '+x+' '+y+' H '+Math.sign(x)*50).join(' ');
 const name='WAGO '+entry.orderCode+' · '+entry.channels+' '+entry.direction;
 const low=entry.switching==='low',wiring=railNames.map(group=>group.map(pin=>pins.indexOf(pin)));
 sourceParts[id]={
   source:'adigunEplanAI',revision:'08de2baef08e1284926c29277797a1ce6fe83ec3',discipline:'PLC',category:'WAGO '+entry.orderCode.slice(0,3)+' I/O',
   family:input?'Digital inputs':'Digital outputs',manufacturer:'WAGO',model:name,orderCode:entry.orderCode,short:entry.orderCode,prefix:'A',
   modelId:'eplan-digital-io',pins,terminals:pins.map((id,i)=>({id,label:ribbon?id.replace(/^(?:DO|24V-|0V-)/,''):id,
     name:id,kind:channels.includes(id)?'signal':'power',direction:channels.includes(id)?input?'input':'output':'bidirectional'})),
   digitalInputs:input?channels:[],digitalOutputs:!input&&railNames.length?channels:[],ioRails:railNames,lowSide:low,wiring,
   fields:{comment:{type:'string',default:'',maximumLength:160},
     ...Object.fromEntries((input||!railNames.length?[]:channels).map(pin=>['force'+pin,{type:'choice',label:'Force '+pin,default:'false',choices:{false:'Off',true:'On'}}]))},
   specifications:{Channels:entry.channels,Switching:entry.switching+'-side','Field voltage':{value:24,unit:'V DC'},
     Technology:entry.connectionTechnology,...(input?{'Input filter':{value:entry.filterMs,unit:'ms'}}:{'Output current':{value:entry.outputCurrentA,unit:'A'}}),
     'Width (mm)':entry.widthMm,'Height (mm)':entry.heightMm,'Depth above rail (mm)':entry.railDepthMm,
     'Datasheet revision':entry.revision,Datasheet:'https://wago.priintcloud.com/datasheets/'+order+'/en'},
   labels:points.map(([x,y],i)=>[ribbon?pins[i].replace(/^(?:DO|24V-|0V-)/,''):pins[i],x*.87,y-5]),
   previewBounds:'-98 '+(top-10)+' 196 '+(bottom-top+20),
   documentation:'Field connector and documented supply links. Live I/O requires accessible field supply terminals. Side-bus and timing are outside this model.'
 };
 parts[id]=[name,'24 V DC',path,points];
}
for(const entry of [...eplanParts,siprotec7sj82,wagoPfc200]){
 const id='eplan:'+entry.id;
 const physical=entry.id.endsWith(':physical');
 const {symbol}=entry;
 const smallestGap=Math.min(...symbol.pins.flatMap((pin,i)=>symbol.pins.slice(i+1).map(other=>Math.hypot(pin.x-other.x,pin.y-other.y))));
 const scale=Math.max(120/Math.min(symbol.width,symbol.height),20/smallestGap);
 const grid=n=>Math.round(n*scale/20)*20;
 const pinPoints=symbol.pins.map(({x,y})=>[grid(x),grid(y)]);
 if(new Set(pinPoints.map(point=>point.join(','))).size!==pinPoints.length)throw Error('Overlapping EPLAN pins: '+id);
 const endpoint=point=>{
   const index=symbol.pins.findIndex(p=>p.x===point.x&&p.y===point.y);
   return index<0?[point.x*scale,point.y*scale]:pinPoints[index];
 };
 const paths=[],circles=[],labels=[];
 for(const shape of symbol.artwork){
   if(shape.kind==='line')paths.push('M'+endpoint(shape.from).join(' ')+'L'+endpoint(shape.to).join(' '));
   else if(shape.kind==='circle')circles.push([shape.center.x*scale,shape.center.y*scale,shape.radiusMm*scale]);
   else if(shape.kind==='rect')paths.push(`M ${shape.x*scale} ${shape.y*scale} h ${shape.width*scale} v ${shape.height*scale} h ${-shape.width*scale} Z`);
   else if(shape.kind==='text')labels.push([shape.text,shape.x*scale,shape.y*scale]);
 }
 if(physical)for(const [index,[x,y]] of pinPoints.entries()){
   labels.push([symbol.pins[index].localNumber,x*.72,y-4]);
 }
 sourceParts[id]={
   source:'adigunEplanAI',revision:entry.revision??'08de2baef08e1284926c29277797a1ce6fe83ec3',
   discipline:entry.category==='automation'?'PLC':'Electrical',
   category:entry.category==='automation'?'Automation':'Protection',family:entry.category==='automation'?'WAGO I/O System':'Protection relays',
   manufacturer:entry.manufacturer,model:entry.model,short:entry.model,prefix:'U',
   libraryAliasOf:sourceParts[id+':io']?id+':io':undefined,
   package:symbol.view,pins:symbol.pins.map(p=>p.localNumber),terminals:symbol.pins,
   schematic:symbol.id,numberingNote:symbol.numberingNote,
   specifications:entry.ratings,fields:entry.fields,datasheet:entry.datasheet,circles,labels,
   ...(physical?{short:entry.model+' · '+symbol.pins.length+' terminals',modelId:'ideal-terminal-block',
     wiring:symbol.internalConnections.map(group=>group.map(terminal=>symbol.pins.findIndex(pin=>pin.id===terminal))),
     documentation:symbol.numberingNote}:{}),
   previewBounds:[-symbol.width*scale/2-12,-symbol.height*scale/2-12,symbol.width*scale+24,symbol.height*scale+24].join(' ')
 };
 parts[id]=[entry.manufacturer+' '+entry.model+' · '+entry.name,entry.model,paths.join(' '),pinPoints];
}
// Compact editor artwork, with leads and terminal marks aligned to the engineering grid.
const eplanAlternateArtwork={
 'phoenix-contact-3212147-rail-view':{
   category:'Terminal Blocks',path:'M -60 0 H -24 M 24 0 H 60 M -24 -16 H 24 V 16 H -24 Z M 0 16 V 24 M -15 24 H 15 M -10 30 H 10 M -4 36 H 4 M 0 36 V 60',
   points:[[-60,0],[60,0],[0,60]],labels:[['PE',0,4],['1',-60,-9],['2',60,-9],['RAIL',25,66]]
 },
 'siemens-5sy4110-7':{
   category:'Circuit Breakers',path:'M -60 0 H -18 L 15 -18 M 18 0 H 60 M -30 -30 H 30 V 30 H -30 Z',
   points:[[-60,0],[60,0]],labels:[['C10',0,44],['TOP',-60,-10],['BOTTOM',60,-10]]
 },
 'sew-eurodrive-drn132m4-delta-board':{
   category:'Motors',path:'M -100 -60 H 100 V 60 H -100 Z',
   points:[[-60,-40],[0,-40],[60,-40],[0,40],[60,40],[-60,40],[120,0]],
   labels:[['M · Δ terminal view',0,4],['U1',-60,-49],['V1',0,-49],['W1',60,-49],
     ['U2',0,54],['V2',60,54],['W2',-60,54],['PE',120,-9]]
 }
};
for(const entry of eplanCableViews){
 const {pins,internalConnections}=entry.symbol;
 const points=pins.map(({x,y})=>[Math.sign(x)*100,Math.round(y/20)*20]);
 const labels=[
   ['ÖLFLEX 110 · '+entry.specifications.coreCount.value+'G'+entry.specifications.crossSection.value,0,-59],
   ...points.map(([x,y],i)=>[pins[i].localNumber,x,y-6])
 ];
 let path='M -65 -52 H 65 V 52 H -65 Z';
 for(const [from] of internalConnections){
   const y=points[pins.findIndex(pin=>pin.id===from)][1];
   path+=' M -100 '+y+' H 100';
   labels.push([pins.find(pin=>pin.id===from).localNumber.slice(2),0,y-4]);
 }
 eplanAlternateArtwork[entry.id]={category:'Wiring & Cables',path,points,labels};
}
for(const entry of eplanCompactTerminations){
 eplanAlternateArtwork[entry.id]={
   category:'Terminal Blocks',path:'M -60 0 H -24 M 24 0 H 60 M -24 -16 H 24 V 16 H -24 Z',
   points:[[-60,0],[60,0]],labels:[['1',-60,-9],['2',60,-9]]
 };
}
for(const entry of [...eplanAlternateViews,...eplanCableViews,...eplanCompactTerminations]){
 const {category,path,points,labels}=eplanAlternateArtwork[entry.id];
 const {pins,internalConnections,numberingNote}=entry.symbol;
 const id='eplan:'+entry.id,orderCode=entry.manufacturerPartNumber;
 const wiring=internalConnections.map(group=>group.map(terminal=>pins.findIndex(pin=>pin.id===terminal)));
 sourceParts[id]={
   source:'adigunEplanAI',revision:'b28eb02ab9dd15625f929ef5dbc4e6089f4bdf94',discipline:'Electrical',category,
   family:category,manufacturer:entry.manufacturer,model:entry.model,
   orderCode,
   short:entry.id.endsWith('rail-view')?orderCode+' · RAIL':entry.id.endsWith('delta-board')?orderCode+' · Δ':orderCode,
   prefix:entry.referencePrefix,schematic:entry.symbol.id,pins:pins.map(pin=>pin.localNumber),terminals:pins,
   fields:entry.instanceProperties,specifications:entry.specifications,evidence:entry.sources,
   wiring,modelId:wiring.length?'ideal-terminal-block':undefined,documentation:numberingNote,
   circles:points.map(([x,y])=>[x,y,3]),labels
 };
 parts[id]=[entry.manufacturer+' '+orderCode+' · '+entry.name,orderCode,path,points];
}
for(const entry of schneiderControls){
 const id='eplan:'+entry.id,orderCode=entry.manufacturerPartNumber;
 const pilot=entry.family==='pilot-light';
 const category=pilot?'Indication':'Switches & Contacts';
 const name=entry.manufacturer+' '+orderCode+' · '+entry.name;
 const terminals=entry.symbol.pins;
 const offsets=[[-60,0],[60,0]];
 const labels=terminals.map((terminal,index)=>[terminal.localNumber,offsets[index][0],-10]);
 if(pilot)labels.push([entry.specifications.lensColour.value+' lens',0,50]);
 const path=pilot
   ?'M -60 0 H -22 M 22 0 H 60 M -22 0 A 22 22 0 1 0 22 0 A 22 22 0 1 0 -22 0 M -15 -15 L 15 15 M -15 15 L 15 -15'
   :'M -60 0 H -55 M 55 0 H 60';
 sourceParts[id]={
   source:'adigunEplanAI',revision:'b28eb02ab9dd15625f929ef5dbc4e6089f4bdf94',discipline:'Electrical',
   category,family:pilot?'Pilot lights':'Auxiliary contact blocks',manufacturer:entry.manufacturer,
   model:name,orderCode,short:orderCode,prefix:entry.referencePrefix,pins:terminals.map(terminal=>terminal.localNumber),
   terminals,schematic:entry.symbol.id,labels,previewBounds:'-75 -40 150 100',
   fields:{...entry.instanceProperties,...(pilot?{}:{pressed:{type:'choice',label:'Contact position',default:'false',choices:{false:'Released',true:'Actuated'}}})},
   specifications:entry.specifications,datasheet:entry.sources[0].url,evidence:entry.sources,
   documentation:entry.symbol.numberingNote,
   ...(pilot?{}:{modelId:'ideal-terminal-block',normallyClosed:false,wiring:[[0,1]],
     knife:{open:entry.symbol.artwork[0].d,closed:'M -55 0 H 55'}})
 };
 parts[id]=[name,orderCode,path,offsets];
}
for(const entry of [...siemensSwitchgear,...isolatorPressure].filter(entry=>['terminal-support','switch-disconnector'].includes(entry.family))){
 const id='eplan:'+entry.id,orderCode=entry.manufacturerPartNumber;
 const support=entry.family==='terminal-support';
 const terminals=entry.symbol.pins;
 const offsets=terminals.map(({x,y})=>support?[Math.sign(x)*80,Math.sign(y)*20]:[
   Math.sign(x)*Math.round(Math.abs(x)/20)*20,Math.sign(y)*60
 ]);
 const labels=terminals.map((terminal,index)=>{
   const [x,y]=offsets[index];
   return [terminal.localNumber,support?x*.75:x,y+(support?-6:Math.sign(y)*14)];
 });
 if(support)labels.push(['MATE = relay interface',0,48]);
 const poleXs=offsets.filter(([,y])=>y<0).map(([x])=>x);
 const path=support
   ?'M -60 -36 H 60 V 36 H -60 Z M -80 -20 H 80 M -80 0 H 80 M -80 20 H 80'
   :poleXs.map(x=>`M ${x} -60 V -12 M ${x} 12 V 60`).join(' ');
 const name=entry.manufacturer+' '+orderCode+' · '+entry.name;
 sourceParts[id]={
   source:'adigunEplanAI',revision:'b28eb02ab9dd15625f929ef5dbc4e6089f4bdf94',discipline:'Electrical',
   category:'Protection & Switchgear',family:support?'Overload relay supports':'Switch disconnectors',
   manufacturer:entry.manufacturer,model:name,short:orderCode,prefix:entry.referencePrefix,
   pins:terminals.map(terminal=>terminal.localNumber),terminals,schematic:entry.symbol.id,
   labels,previewBounds:support?'-96 -52 192 108':`${poleXs[0]-30} -84 ${poleXs.at(-1)-poleXs[0]+60} 170`,
   modelId:'ideal-terminal-block',
   wiring:support?entry.symbol.internalConnections.map(group=>group.map(key=>terminals.findIndex(terminal=>terminal.id===key))):poleXs.map((_,index)=>[2*index,2*index+1]),
   fields:{...entry.instanceProperties,...(support?{}:{knifePosition:{type:'choice',label:'Switch position',default:'open',choices:{open:'0 · Open',closed:'1 · Closed'}}})},
   specifications:entry.specifications,datasheet:entry.sources[0].url,evidence:entry.sources,
   documentation:entry.symbol.numberingNote+(support?'':' MultiEditor models only ideal settled open and closed states.'),
   ...(support?{}:{
     circles:poleXs.flatMap(x=>[[x,-12,2.6],[x,12,2.6]]),
     dashedPath:`M ${poleXs[0]} 0 H ${poleXs.at(-1)}`,
     knife:{
       open:poleXs.map(x=>`M ${x} -12 L ${x+12} 9`).join(' '),
       closed:poleXs.map(x=>`M ${x} -12 V 12`).join(' ')
     }
   })
 };
 parts[id]=[name,orderCode,path,offsets];
}
{
 const entry=isolatorPressure.find(entry=>entry.family==='pressure-switch');
 const id='eplan:'+entry.id,orderCode=entry.manufacturerPartNumber;
 const name=entry.manufacturer+' '+orderCode+' · '+entry.name;
 const terminals=entry.symbol.pins;
 const offsets=terminals.map(({x,y})=>[Math.sign(x)*40,Math.sign(y)*60]);
 const labels=terminals.map((terminal,index)=>{
   const [x,y]=offsets[index];
   return [terminal.localNumber,x,y+Math.sign(y)*14];
 });
 labels.push([orderCode,0,-8],['Pressure terminal interface',0,10]);
 const path='M -70 -30 H 70 V 30 H -70 Z '+offsets.map(([x,y])=>`M ${x} ${y} V ${Math.sign(y)*30}`).join(' ');
 const fields=Object.fromEntries(Object.entries(entry.instanceProperties).map(([key,field])=>[
   key,field.type==='number'?{...field,min:field.minimum,max:field.maximum}:field
 ]));
 sourceParts[id]={
   source:'adigunEplanAI',revision:'b28eb02ab9dd15625f929ef5dbc4e6089f4bdf94',discipline:'Electrical',
   category:'Sensors & Process Control',family:'Mechanical pressure switches',manufacturer:entry.manufacturer,
   model:name,short:orderCode,prefix:entry.referencePrefix,pins:terminals.map(terminal=>terminal.localNumber),
   terminals,schematic:entry.symbol.id,labels,previewBounds:'-86 -88 172 176',fields,
   specifications:entry.specifications,datasheet:entry.sources[0].url,evidence:entry.sources,documentation:entry.symbol.numberingNote
 };
 parts[id]=[name,orderCode,path,offsets];
}
{
 const entry=siemensSwitchgear.find(entry=>entry.family==='isolator-auxiliary');
 const id='eplan:'+entry.id,orderCode=entry.manufacturerPartNumber;
 const name=entry.manufacturer+' '+orderCode+' · '+entry.name;
 const terminals=entry.symbol.pins;
 const offsets=[[-60,-20],[60,-20],[-60,20],[60,20]];
 const path='M -60 -20 H -12 M 12 -20 H 60 M -60 20 H -12 M 12 20 H 60';
 sourceParts[id]={
   source:'adigunEplanAI',revision:'b28eb02ab9dd15625f929ef5dbc4e6089f4bdf94',discipline:'Electrical',
   category:'Protection & Switchgear',family:'Auxiliary switch contacts',manufacturer:entry.manufacturer,
   model:name,short:orderCode,prefix:entry.referencePrefix,pins:terminals.map(terminal=>terminal.localNumber),
   terminals,schematic:entry.symbol.id,
   labels:terminals.map((terminal,index)=>[terminal.localNumber,offsets[index][0],offsets[index][1]-8]),
   previewBounds:'-78 -48 156 92',modelId:'ideal-terminal-block',contactStateProperty:'actuated',
   switchedContacts:{released:[[2,3]],energized:[[0,1]]},
   contactPaths:{
     released:'M -12 -20 L 10 -32 M -12 20 H 12 M -7 27 L 7 13',
     energized:'M -12 -20 H 12 M -12 20 L 10 8 M -7 27 L 7 13'
   },
   fields:{...entry.instanceProperties,actuated:{type:'choice',label:'Auxiliary state',default:'false',choices:{false:'Released',true:'Actuated'}}},
   specifications:entry.specifications,datasheet:entry.sources[0].url,evidence:entry.sources,
   documentation:entry.symbol.numberingNote+' MultiEditor models the two settled contact states with manual actuation.'
 };
 parts[id]=[name,orderCode,path,offsets];
}
for(const entry of motorSwitchgear){
 const id='eplan:'+entry.id,orderCode=entry.manufacturerPartNumber;
 const name=entry.manufacturer+' '+orderCode+' · '+entry.name;
 const terminals=entry.symbol.pins;
 const grid=n=>Math.sign(n)*Math.round(Math.abs(n)/20)*20;
 const offsets=terminals.map(({x,y})=>[grid(x),grid(y)]);
 const contactor=entry.family==='contactor',overload=entry.family==='motor-overload-relay';
 const labels=terminals.map((terminal,index)=>{
   const [x,y]=offsets[index];
   return [terminal.localNumber,overload&&index>=6?x+20:x,y+(overload&&index>=6?3:Math.sign(y)*12)];
 });
 const xs=contactor?offsets.slice(2).filter(([,y])=>y<0).map(([x])=>x):offsets.slice(0,3).map(([x])=>x);
 const phasePairs=contactor?[[2,3],[4,5],[6,7]]:[[0,3],[1,4],[2,5]];
 let path,contactPaths,switchedContacts;
 if(contactor){
   path='M -120 -20 H -98 V -17 M -120 20 H -98 V 17 M -98 -17 H -70 V 17 H -98 Z M -92 -8 a 4 8 0 0 1 8 0 a 4 8 0 0 1 8 0 ';
   path+=xs.map(x=>`M ${x} -60 V -15 M ${x} 15 V 60`).join(' ');
   contactPaths={
     released:xs.map((x,i)=>i===4?`M ${x} -15 V 15`:`M ${x} -15 L ${x+10} 6`).join(' '),
     energized:xs.map((x,i)=>i===4?`M ${x} -15 L ${x+10} 6`:`M ${x} -15 V 15`).join(' ')
   };
   switchedContacts={released:[[10,11]],energized:[...phasePairs,[8,9]]};
 }else if(overload){
   const [[x,y95],[,y96],[,y97],[,y98]]=offsets.slice(6);
   path=xs.map(x=>`M ${x} -100 V -18 M ${x-7} -18 H ${x+7} V 18 H ${x-7} Z M ${x} 18 V 100`).join(' ');
   labels.push(...xs.map(x=>['θ',x,4]));
   contactPaths={
     released:`M ${x} ${y95} V ${y96} M ${x} ${y97} l 10 12`,
     energized:`M ${x} ${y95} l 10 12 M ${x} ${y97} V ${y98}`
   };
   switchedContacts={released:[...phasePairs,[6,7]],energized:[...phasePairs,[8,9]]};
 }else{
   path=xs.map(x=>`M ${x} -100 V -34 M ${x} -14 V 30 l -5 6 10 6 -10 6 5 6 V 100`).join(' ');
   labels.push(...xs.map(x=>['I>',x+17,47]));
   contactPaths={
     released:xs.map(x=>`M ${x} -34 L ${x+12} -14`).join(' '),
     energized:xs.map(x=>`M ${x} -34 V -14`).join(' ')
   };
   switchedContacts={released:[],energized:phasePairs};
 }
 const stateLabel=contactor?'Manual coil state':overload?'Manual trip state':'Breaker position';
 const stateChoices=contactor?{false:'Released',true:'Actuated'}:overload?{false:'Reset',true:'Tripped'}:{false:'Open',true:'Closed'};
 const fields=Object.fromEntries(Object.entries(entry.instanceProperties).map(([key,field])=>[
   key,field.type==='number'?{...field,min:field.minimum,max:field.maximum}:field
 ]));
 sourceParts[id]={
   source:'adigunEplanAI',revision:'b28eb02ab9dd15625f929ef5dbc4e6089f4bdf94',discipline:'Electrical',
   category:'Protection & Switchgear',family:contactor?'Motor contactors':overload?'Motor overload relays':'Magnetic starter breakers',
   manufacturer:entry.manufacturer,model:name,short:orderCode,prefix:entry.referencePrefix,
   pins:terminals.map(terminal=>terminal.localNumber),terminals,schematic:entry.symbol.id,
   labels,previewBounds:contactor?'-145 -88 322 178':'-88 -122 228 244',
   modelId:'ideal-terminal-block',contactStateProperty:'actuated',contactPaths,switchedContacts,
   dashedPath:contactor?'M -40 -32 V 32':overload?'M -60 0 H 75':'M -60 0 H 60',
   fields:{...fields,actuated:{type:'choice',label:stateLabel,default:'false',choices:stateChoices}},
   specifications:entry.specifications,datasheet:entry.sources[0].url,evidence:entry.sources,
   documentation:entry.symbol.numberingNote+' MultiEditor provides ideal settled contacts with manual state selection.'
 };
 parts[id]=[name,orderCode,path,offsets];
}
{
 const entry=phoenixElectronicBreaker;
 const id='eplan:'+entry.id,orderCode=entry.manufacturerPartNumber;
 const name=entry.manufacturer+' '+orderCode+' · '+entry.name;
 const terminals=entry.symbol.pins;
 const offsets=terminals.map(({x,y})=>[Math.sign(x)*120,Math.round(y/20)*20]);
 const labels=terminals.map((terminal,index)=>[
   terminal.localNumber,offsets[index][0],offsets[index][1]-9
 ]);
 labels.push(['PTCB · electronic',0,-62],['IN+ → protected OUT+',0,-42],['Adjustable 1–8 A',0,0],
   ['IN−: self supply',0,30],['13/14: NO status',0,55]);
 const path='M -80 -86 H 80 V 94 H -80 Z '+offsets.map(([x,y])=>`M ${x} ${y} H ${Math.sign(x)*80}`).join(' ');
 const rating=entry.instanceProperties.channelCurrentA;
 sourceParts[id]={
   source:'adigunEplanAI',revision:'b28eb02ab9dd15625f929ef5dbc4e6089f4bdf94',discipline:'Electrical',
   category:'Protection & Switchgear',family:'Electronic circuit breakers',manufacturer:entry.manufacturer,
   model:name,short:orderCode,prefix:entry.referencePrefix,pins:terminals.map(terminal=>terminal.localNumber),
   terminals,schematic:entry.symbol.id,labels,previewBounds:'-137 -100 274 210',modelId:'ideal-terminal-block',
   wiring:entry.symbol.internalConnections.map(group=>group.map(key=>terminals.findIndex(terminal=>terminal.id===key))),
   fields:{...entry.instanceProperties,channelCurrentA:{...rating,min:rating.minimum,max:rating.maximum}},
   specifications:entry.specifications,datasheet:entry.sources[0].url,evidence:entry.sources,documentation:entry.symbol.numberingNote
 };
 parts[id]=[name,orderCode,path,offsets];
}
for(const entry of panelAccessories){
 const id='eplan:'+entry.id,orderCode=entry.manufacturerPartNumber;
 const name=entry.manufacturer+' '+orderCode+' · '+entry.name;
 const enclosure=entry.family==='mechanical-enclosure';
 const {width:{value:width},height:{value:height},depth:{value:depth}}=entry.specifications.dimensions;
 const scale=enclosure ? .5 : Math.max(entry.panelFootprint?1:.5,120/Math.max(width,height));
 const w=width*scale,h=height*scale;
 const rectangle=(w,h)=>`M ${-w/2} ${-h/2} h ${w} v ${h} h ${-w} Z`;
 let path=rectangle(w,h);
 const labels=[[entry.model,0,-h/2-12],[`${width} × ${height} × ${depth} mm`,0,h/2+17]];
 if(enclosure){
   const plate=entry.specifications.mountingPlate;
   path+=' '+rectangle(plate.width.value*scale,plate.height.value*scale);
   labels.push([`Mounting plate ${plate.width.value} × ${plate.height.value} mm`,0,0]);
 }else if(entry.family==='mechanical-support')labels.push(['SUPPORT',0,0]);
 const halfWidth=Math.max(w/2+16,85);
 sourceParts[id]={
   source:'adigunEplanAI',revision:'b28eb02ab9dd15625f929ef5dbc4e6089f4bdf94',discipline:'Mechanical',
   category:'Panel Hardware',family:enclosure?'Enclosures':entry.family==='mechanical-support'?'Overload relay mounts':'Terminal accessories',
   manufacturer:entry.manufacturer,model:name,short:orderCode,prefix:entry.referencePrefix,
   pins:[],terminals:[],schematic:entry.symbol.id,labels,
   previewBounds:`${-halfWidth} ${-h/2-25} ${halfWidth*2} ${h+55}`,
   fields:entry.instanceProperties,specifications:entry.specifications,
   datasheet:entry.sources[0].url,evidence:entry.sources,documentation:entry.symbol.numberingNote
 };
 parts[id]=[name,orderCode,path,[]];
}
for(const entry of powerLabSpacialEnclosures){
 const id='powerlab:'+entry.id,orderCode=entry.orderCode;
 const {widthMm,heightMm,depthMm}=entry.ratings;
 const w=widthMm*.4,h=heightMm*.4;
 const left=-w/2,right=w/2,top=-h/2,bottom=h/2;
 const roof=top+8,doorTop=roof+6,doorBottom=bottom-6;
 const path=`M ${left} ${top} H ${right} V ${roof} H ${left} Z
   M ${left+3} ${roof} V ${bottom} H ${right-3} V ${roof}
   M ${left+9} ${doorTop} H ${right-9} V ${doorBottom} H ${left+9} Z
   M ${right-17} -10 V 10`;
 const name=entry.manufacturer+' '+orderCode+' · Spacial S3HD wall enclosure';
 const halfWidth=Math.max(w/2+12,82);
 sourceParts[id]={
   source:'AdigunPowerLab',revision:'826c065cd1a353fd086d76a6410095fffda4db46',discipline:'Mechanical',
   category:'Panel Hardware',family:'Spacial S3HD enclosures',manufacturer:entry.manufacturer,
   model:name,short:orderCode,prefix:'ENC',pins:[],terminals:[],
   labels:[[orderCode,0,top-12],[`${widthMm} × ${heightMm} × ${depthMm} mm`,0,bottom+17]],
   previewBounds:`${-halfWidth} ${top-25} ${halfWidth*2} ${h+55}`,
   fields:{location:{type:'string',default:'',maximumLength:80},marking:{type:'string',default:'',maximumLength:40}},
   specifications:{...entry.ratings,...entry.conditions},datasheet:entry.source.url,evidence:entry.source,
   documentation:'Scaled front view of the wall enclosure and rain cover. Bonding points and enclosure thermal behavior are outside the source model.'
 };
 parts[id]=[name,orderCode,path,[]];
}
for(const entry of powerLabEatonPvFuses){
 const id='powerlab:'+entry.id, name=entry.manufacturer+' '+entry.orderCode+' · PV fuse';
 const pins=entry.terminals.map(terminal=>terminal.id);
 const path='M -60 0 H -24 M 24 0 H 60 M -24 -12 H 24 V 12 H -24 Z';
 sourceParts[id]={
   source:'AdigunPowerLab',revision:'826c065cd1a353fd086d76a6410095fffda4db46',discipline:'Electrical',
   category:'Protection Devices',family:'Eaton Bussmann PV fuses',manufacturer:entry.manufacturer,
   model:name,orderCode:entry.orderCode,short:entry.orderCode,prefix:'FU',modelId:'ideal-terminal-block',pins,
   terminals:entry.terminals.map((terminal,i)=>({...terminal,label:String(i+1),name:terminal.connector??terminal.interface})),
   wiring:[[0,1]],knife:{closed:'M -23 0 H 23',open:'M -23 0 H -8 M 8 0 H 23'},
   fields:{knifePosition:{type:'choice',label:'Fuse state',default:'closed',choices:{closed:'Intact / replaced',open:'Open'}},
     marking:{type:'string',default:'',maximumLength:40}},
   specifications:{...entry.ratings,...entry.conditions,Source:entry.source.url,'Source page':entry.source.pageLabel??entry.source.page},
   labels:[['1',-48,15],['2',48,15]],previewBounds:'-72 -30 144 62',
   documentation:'Ideal intact or open continuity. The listed ratings come from the PowerLab record. Automatic fuse timing and breaking behavior are outside this model.'
 };
 parts[id]=[name,entry.orderCode,path,[[-60,0],[60,0]]];
}
for(const entry of powerLabLappCables){
 const id='powerlab:'+entry.id, name=entry.manufacturer+' '+entry.model;
 const groups=new Map();
 entry.terminals.forEach((terminal,i)=>{
   if(!groups.has(terminal.group))groups.set(terminal.group,[]);
   groups.get(terminal.group).push(i);
 });
 const wiring=[...groups.values()],points=[],labels=[];
 const top=-Math.floor(wiring.length/2)*20,bottom=top+(wiring.length-1)*20;
 const paths=['M -50 '+(top-10)+' H 50 V '+(bottom+10)+' H -50 Z'];
 wiring.forEach((indices,row)=>{
   const y=top+row*20;
   paths.push('M -80 '+y+' H 80');
   for(const index of indices){
     const terminal=entry.terminals[index];
     const x=terminal.id.startsWith('a-')?-80:80;
     points[index]=[x,y];
     labels.push([terminal.group,x*.88,y-5]);
   }
 });
 sourceParts[id]={
   source:'AdigunPowerLab',revision:'826c065cd1a353fd086d76a6410095fffda4db46',discipline:'Electrical',
   category:'Wiring & Cables',family:entry.model.split(/\s+(?=\d+[GXgx]|\d+\/\d+ V)/)[0],
   manufacturer:entry.manufacturer,model:name,orderCode:entry.orderCode,short:entry.orderCode,prefix:'W',modelId:'ideal-terminal-block',
   pins:entry.terminals.map(terminal=>terminal.id),terminals:entry.terminals.map(terminal=>({...terminal,label:terminal.id.toUpperCase(),name:terminal.connector})),
   wiring,labels,fields:{marking:{type:'string',default:'',maximumLength:40},installedLengthM:{type:'number',default:1,min:0,label:'Installed length (m)'}},
   specifications:{...entry.ratings,...entry.conditions,Source:entry.source.url,'Source page':entry.source.pageLabel??entry.source.page},
   previewBounds:'-96 '+(top-19)+' 192 '+(bottom-top+38),
   documentation:'Each conductor connects its corresponding ends. Protective earth and shield have separate terminals where documented. Length is recorded in Properties.'
 };
 parts[id]=[name,entry.orderCode,paths.join(' '),points];
}
for(const entry of powerLabTransformers){
 const id='powerlab:'+entry.id,name=entry.manufacturer+' '+entry.orderCode+' · Control transformer';
 const primary=entry.terminals.filter(pin=>pin.interface==='transformer-primary');
 const secondary=entry.terminals.filter(pin=>pin.interface==='transformer-secondary');
 const terminals=[...primary,...secondary].map(pin=>({...pin,label:pin.group.replace(/^(?:primary|secondary) /,'')}));
 const points=terminals.map((pin,index)=>index<primary.length?[-80,(index-2)*20]:
   [80,(index-primary.length-Math.floor(secondary.length/2))*20]);
 const path='M -6 -45 V 45 M 6 -45 V 45 M -25 -40 Q -4 -30 -25 -20 Q -4 -10 -25 0 Q -4 10 -25 20 Q -4 30 -25 40 '+
   'M 25 -40 Q 4 -30 25 -20 Q 4 -10 25 0 Q 4 10 25 20 Q 4 30 25 40 '+
   points.map(([x,y])=>'M '+x+' '+y+' H '+Math.sign(x)*25).join(' ');
 const single=secondary.length===2;
 sourceParts[id]={
   source:'AdigunPowerLab',revision:'826c065cd1a353fd086d76a6410095fffda4db46',discipline:'Electrical',
   category:'Transformers',family:single?'ABL6 control transformers':'ABT7 dual-secondary transformers',
   manufacturer:entry.manufacturer,model:name,orderCode:entry.orderCode,short:entry.orderCode,prefix:'T',
   modelId:single?'powerlab-abl6-transformer':undefined,pins:terminals.map(pin=>pin.id),terminals,
   transformerProfile:single?{inputVoltages:entry.ratings.primaryV,secondaryVoltage:entry.ratings.secondaryV}:undefined,
   acTransformer:{
     primary:primary.map(({group},pin)=>({pin,voltage:Number(group.match(/[-+]?\d+/)?.[0])})),
     secondaries:(single?[['secondary-2','secondary-1']]:[
       ['secondary-1-start','secondary-1-end'],['secondary-2-start','secondary-2-end']
     ]).map(ids=>({pins:ids.map(id=>terminals.findIndex(pin=>pin.id===id)),secondaryVolts:entry.ratings.secondaryV}))
   },
   fields:{marking:{type:'string',default:'',maximumLength:40},comment:{type:'string',default:'',maximumLength:160}},
   specifications:{...entry.ratings,...entry.conditions,Source:entry.source.url,'Source page':entry.source.page},
   labels:points.map(([x,y],i)=>[terminals[i].label,x*.85,y-5]),previewBounds:'-109 -57 218 114',
   documentation:single?'Ideal AC winding ratio with the selected primary taps. Winding losses and saturation are excluded.':
     'Ideal AC with two separately exposed windings. Draw the secondary jumper connections to model series or parallel operation. Winding losses and saturation are excluded.'
 };
 parts[id]=[name,entry.orderCode,path,points];
}
for(const entry of [...powerLabMiniatureBreakers,...powerLabResidualAndSwitches,...powerLabMotorBreakers]){
 const id='powerlab:'+entry.id,name=entry.manufacturer+' '+entry.orderCode+' · '+entry.family;
 const count=entry.ratings.poles,points=[],paths=[],open=[],closed=[],groups=[],labels=[];
 const residual=entry.family==='iID',isolator=entry.family==='iSW';
 const motor=entry.ratings.thermalMinA!==undefined;
 const terminalLabels=entry.terminals.map((pin,i)=>motor?pin.connector.split(' ')[0]:pin.id.startsWith('neutral-')?'N':String(i+1));
 for(let pole=0;pole<count;pole++){
   const stem=residual&&pole===count-1?'neutral':'pole-'+(pole+1);
   const group=['top','bottom'].map(side=>entry.terminals.findIndex(pin=>pin.id===stem+'-'+side));
   if(group.includes(-1))throw Error('PowerLab pole mapping missing: '+entry.id);
   const x=(pole-Math.floor(count/2))*40;
   points[group[0]]=[x,-60];points[group[1]]=[x,60];groups.push(group);
   paths.push('M '+x+' -60 V -13 M '+x+' 13 V 60');
   open.push('M '+x+' -13 L '+(x+12)+' 7');
   closed.push('M '+x+' -13 V 13');
   labels.push([terminalLabels[group[0]],x,-67],[terminalLabels[group[1]],x,74]);
 }
 const nameplate=motor?entry.ratings.thermalMinA+'–'+entry.ratings.thermalMaxA+' A':
   entry.ratings.curve?entry.ratings.curve+entry.ratings.ratedCurrentA:entry.ratings.ratedCurrentA+' A';
 sourceParts[id]={
   source:'AdigunPowerLab',revision:'826c065cd1a353fd086d76a6410095fffda4db46',discipline:'Electrical',
   category:isolator?'Switchgear':'Protection Devices',family:'Schneider '+entry.family,manufacturer:entry.manufacturer,model:name,orderCode:entry.orderCode,short:entry.orderCode,
   prefix:isolator?'QS':'QF',modelId:'ideal-terminal-block',pins:entry.terminals.map(pin=>pin.id),
   terminals:entry.terminals.map((pin,i)=>({...pin,label:terminalLabels[i],name:motor?pin.connector:pin.id})),

   wiring:groups,knife:{open:open.join(' '),closed:closed.join(' ')},
   fields:{knifePosition:{type:'choice',label:isolator?'Switch position':'Breaker state',default:'closed',choices:{closed:'Closed',open:isolator?'Open':'Open / tripped'}},
     ...(motor?{thermalSettingA:{type:'number',label:'Thermal dial setting (A)',default:'',
       min:entry.ratings.thermalMinA,max:entry.ratings.thermalMaxA}}:{}),
     marking:{type:'string',default:'',maximumLength:40}},
   specifications:{...entry.ratings,...entry.conditions,Source:entry.source.url,'Source page':entry.source.pageLabel??entry.source.page},
   labels,previewBounds:(points[0][0]-22)+' -83 '+((count-1)*40+50)+' 169',
   documentation:'All poles switch together and stay electrically separate. '+
     (motor?'The thermal dial records the specified current setting. ':'')+
     'The manual model simulates closed and open states.'
 };
 parts[id]=[name,nameplate,paths.join(' '),points];
}
for(const entry of powerLabContactors){
 const id='powerlab:'+entry.id,name=entry.manufacturer+' '+entry.orderCode+' · iCT contactor';
 const count=entry.ratings.poles,points=[],paths=[],released=[],energized=[],groups=[];
 for(let pole=0;pole<count;pole++){
   const x=(pole-Math.floor(count/2))*40;
   const group=['top','bottom'].map(side=>entry.terminals.findIndex(pin=>pin.id==='pole-'+(pole+1)+'-'+side));
   points[group[0]]=[x,-60];points[group[1]]=[x,60];groups.push(group);
   paths.push('M '+x+' -60 V -13 M '+x+' 13 V 60');
   released.push('M '+x+' -13 L '+(x+12)+' 7');
   energized.push('M '+x+' -13 V 13');
 }
 const left=points[0][0]-80;
 for(const [index,pin] of ['a1','a2'].entries())points[entry.terminals.findIndex(t=>t.id===pin)]=[left,index?20:-20];
 paths.push('M '+left+' -20 H '+(left+20)+' V 20 H '+left+' M '+(left+9)+' -12 H '+(left+32)+' V 12 H '+(left+9)+' Z');
 const {coilMinV,coilMaxV}=entry.ratings;
 sourceParts[id]={
   source:'AdigunPowerLab',revision:'826c065cd1a353fd086d76a6410095fffda4db46',discipline:'Electrical',
   category:'Contactors & Starters',family:'Schneider iCT contactors',manufacturer:entry.manufacturer,model:name,orderCode:entry.orderCode,short:entry.orderCode,
   prefix:'KM',modelId:'powerlab-wired-contactor',pins:entry.terminals.map(pin=>pin.id),
   terminals:entry.terminals.map(pin=>({...pin,label:pin.group,name:pin.id})),
   coilTerminals:['a1','a2'],coilSupply:{minimumVoltageV:coilMinV,maximumVoltageV:coilMaxV},coilMode:'AC',
   coilFrequencyHz:entry.conditions.coilFrequencyHz,switchedContacts:{released:[],energized:groups},
   contactPaths:{released:released.join(' '),energized:energized.join(' ')},
   fields:{marking:{type:'string',default:'',maximumLength:40}},
   specifications:{...entry.ratings,...entry.conditions,Source:entry.source.url,'Source page':entry.source.pageLabel??entry.source.page},
   labels:points.map(([x,y],i)=>[entry.terminals[i].group,x,y+(y>0?13:-7)]),
   previewBounds:(left-14)+' -82 '+((count-1)*40+124)+' 169',
   documentation:'The AC coil closes all normally open poles within the listed voltage and frequency range. Manual selector action is outside the model.'
 };
 parts[id]=[name,coilMinV+'–'+coilMaxV+' V AC',paths.join(' '),points];
}
for(const entry of powerLabHeaters){
 const id='powerlab:'+entry.id,name=entry.manufacturer+' '+entry.model+' · Strip heater';
 const pins=entry.terminals.map(pin=>pin.id);
 const path='M -60 0 H -31 M 31 0 H 60 M -31 -17 H 31 V 17 H -31 Z M -25 7 Q -19 -13 -13 7 T -1 7 T 11 7 T 23 7';
 sourceParts[id]={
   source:'AdigunPowerLab',revision:'826c065cd1a353fd086d76a6410095fffda4db46',discipline:'Electrical',
   category:'Industrial Loads',family:'Chromalox strip heaters',manufacturer:entry.manufacturer,model:name,orderCode:entry.orderCode,short:entry.orderCode,
   prefix:'EH',modelId:'powerlab-ac-heater',pins,terminals:entry.terminals.map(pin=>({...pin,label:pin.group,name:pin.connector})),
   fields:{enabled:{type:'choice',label:'Simulation',default:'true',choices:{true:'Enabled',false:'Disabled'}},marking:{type:'string',default:'',maximumLength:40}},
   heaterRating:{voltage:entry.ratings.ratedVoltageV,power:entry.ratings.powerW},
   specifications:{...entry.ratings,...entry.conditions,Source:entry.source.url,'Source page':entry.source.page},
   labels:[['1',-47,-9],['2',47,-9]],previewBounds:'-72 -32 144 64',
   documentation:'Reports catalog wattage at the rated AC voltage. Heating dynamics and off-nominal power are outside the model.'
 };
 parts[id]=[name,entry.orderCode,path,[[-60,0],[60,0]]];
}
for(const entry of powerLabMeters){
 const id='powerlab:'+entry.id,name=entry.manufacturer+' '+entry.orderCode+' · Energy meter';
 const pairs=['ac-line','ac-neutral'].map(role=>entry.terminals.flatMap((pin,i)=>pin.interface===role?[i]:[]));
 if(pairs.some(pair=>pair.length!==2))throw Error('PowerLab meter terminal mapping: '+id);
 const points=[],paths=['M -45 -44 H 45 V 44 H -45 Z M -28 -11 H 28 V 11 H -28 Z'];
 pairs.forEach(([a,b],i)=>{const x=i===0?-20:20;points[a]=[x,-60];points[b]=[x,60];
   paths.push('M '+x+' -60 V -44 M '+x+' 44 V 60')});
 const signals=entry.terminals.flatMap((_,i)=>points[i]?[]:[i]);
 signals.forEach((i,j)=>{
   const side=j%2?1:-1,y=(Math.floor(j/2)-Math.floor(Math.ceil(signals.length/2)/2))*20;
   points[i]=[side*80,y];paths.push('M '+side*45+' '+y+' H '+side*80);
 });
 const {voltageV,voltageTolerancePercent=0}=entry.ratings,tolerance=voltageV*voltageTolerancePercent/100;
 sourceParts[id]={
   source:'AdigunPowerLab',revision:'826c065cd1a353fd086d76a6410095fffda4db46',discipline:'Electrical',
   category:'Measuring & Indication',family:'Schneider iEM meters',manufacturer:entry.manufacturer,model:name,orderCode:entry.orderCode,short:entry.orderCode,
   prefix:'EM',modelId:'powerlab-energy-meter',pins:entry.terminals.map(pin=>pin.id),
   terminals:entry.terminals.map(pin=>({...pin,label:pin.group,name:pin.id})),wiring:pairs,
   meterSupply:{line:entry.terminals[pairs[0][0]].id,neutral:entry.terminals[pairs[1][0]].id,
     minimumVoltageV:voltageV-tolerance,maximumVoltageV:voltageV+tolerance},
   fields:{marking:{type:'string',default:'',maximumLength:40}},
   specifications:{...Object.fromEntries(Object.entries(entry.ratings).filter(([,value])=>value!==null)),...entry.conditions,
     Source:entry.source.url,'Source page':entry.source.pageLabel??entry.source.page},
   labels:[['kWh',0,4],...points.map(([x,y],i)=>[entry.terminals[i].group,x,y>45?y+13:y-7])],
   previewBounds:'-107 -78 214 161',
   documentation:'Line and neutral pass through on separate paths. The model detects rated AC supply. Energy integration and communications are outside the model.'
 };
 parts[id]=[name,entry.orderCode,paths.join(' '),points];
}
for(const entry of powerLabAltivarDrives){
 const id='powerlab:'+entry.id,name=entry.manufacturer+' '+entry.orderCode+' · Altivar 320';
 const inputs=entry.ratings.supplyPhases===3?3:2;
 const points=entry.terminals.map((pin,index)=>index<inputs?[-80,(index-1)*20]:
   pin.id==='pe'?[0,60]:[80,(index-inputs-1)*20]);
 const path='M -46 -43 H 46 V 43 H -46 Z M -40 37 L 40 -37 M -33 -18 q 7 -12 14 0 t 14 0 M 11 19 q 7 -12 14 0 t 14 0 '+
   points.map(([x,y])=>x===0?'M 0 43 V 60':'M '+x+' '+y+' H '+Math.sign(x)*46).join(' ');
 sourceParts[id]={
   source:'AdigunPowerLab',revision:'826c065cd1a353fd086d76a6410095fffda4db46',discipline:'Electrical',
   category:'Drives',family:'Altivar 320 Compact',manufacturer:entry.manufacturer,model:name,orderCode:entry.orderCode,short:entry.orderCode,
   prefix:'VFD',modelId:'powerlab-altivar-drive',pins:entry.terminals.map(pin=>pin.id),
   terminals:entry.terminals.map(pin=>({...pin,label:pin.group,name:pin.connector})),
   driveInput:{count:inputs,min:entry.ratings.supplyMinV,max:entry.ratings.supplyMaxV},
   fields:{enabled:{type:'choice',label:'Drive command',default:'false',choices:{false:'Stopped',true:'Run'}},
     commandHz:{type:'number',default:50,min:0,label:'Output frequency (Hz)'},
     maximumFrequencyHz:{type:'number',default:50,min:0,label:'Simulation frequency limit (Hz)'},
     marking:{type:'string',default:'',maximumLength:40}},
   specifications:{...entry.ratings,...entry.conditions,Source:entry.source.url,'Source page':entry.source.pageLabel??entry.source.page},
   labels:points.map(([x,y],i)=>[entry.terminals[i].group,x===0?18:x*.83,y-5]),previewBounds:'-104 -53 208 128',
   documentation:'Ideal three-phase output at the commanded frequency when the documented AC input is present. The model uses the input voltage as nominal output line voltage. Drive dynamics and protection are outside the model.'
 };
 parts[id]=[name,entry.orderCode,path,points];
}
for(const entry of powerLabEvlink){
 const id='powerlab:'+entry.id,name=entry.manufacturer+' '+entry.orderCode+' · EVlink Home';
 const three=entry.ratings.phases===3;
 const points=entry.terminals.map((pin,i)=>pin.id==='vehicle'?[80,0]:pin.id==='pe'?[0,60]:[-80,(i-(three?2:1))*20]);
 const path='M -47 -46 H 47 V 46 H -47 Z M -9 -24 H 9 L 0 -6 H 11 L -10 25 L -4 4 H -14 Z M 47 0 H 80 M 0 46 V 60 '+
   points.filter(([x])=>x<0).map(([x,y])=>'M '+x+' '+y+' H -47').join(' ');
 sourceParts[id]={
   source:'AdigunPowerLab',revision:'826c065cd1a353fd086d76a6410095fffda4db46',discipline:'Electrical',
   category:'EV Charging',family:'Schneider EVlink Home',manufacturer:entry.manufacturer,model:name,orderCode:entry.orderCode,short:entry.orderCode,
   prefix:'EVSE',modelId:'powerlab-evlink',pins:entry.terminals.map(pin=>pin.id),
   terminals:entry.terminals.map(pin=>({...pin,label:pin.group,name:pin.connector})),
   evlinkPhases:entry.ratings.phases,
   fields:{enabled:{type:'choice',label:'Simulation',default:'true',choices:{true:'Enabled',false:'Disabled'}},
     marking:{type:'string',default:'',maximumLength:40}},
   specifications:{...entry.ratings,...entry.conditions,Source:entry.source.url,'Source page':entry.source.pageLabel??entry.source.page},
   labels:points.map(([x,y],i)=>[entry.terminals[i].group,x===0?17:x*.83,y-6]),previewBounds:'-109 -57 218 130',
   documentation:'Detects the single-phase supply or three-phase input and checks that separate neutral and PE wires exist. Vehicle charging, signaling and protection are outside the simulation.'
 };
 parts[id]=[name,entry.orderCode,path,points];
}
for(const entry of powerLabApcUps){
 const id='powerlab:'+entry.id,name=entry.manufacturer+' '+entry.orderCode+' · UPS';
 const terminals=entry.terminals.flatMap(port=>/^IEC C/.test(port.connector)?
   ['L','N','PE'].map(contact=>({...port,id:port.id+'-'+contact,label:(port.id==='ac-input'?'IN':port.id.replace('outlet-','OUT '))+' '+contact,
     name:port.connector+' · '+contact})):
   [{...port,label:port.id==='ac-input'?'AC input':'AC output',name:port.connector}]);
 const input=terminals.filter(pin=>pin.interface==='ups-ac-input').length;
 const reach=terminals.length===2?60:100;
 const points=terminals.map((_,i)=>i<input?[-reach,(i-Math.floor(input/2))*20]:
   [reach,(i-input-Math.floor((terminals.length-input)/2))*20]);
 const top=Math.min(-40,...points.map(p=>p[1]-16)),bottom=Math.max(40,...points.map(p=>p[1]+16));
 const path='M -48 '+top+' H 48 V '+bottom+' H -48 Z M -25 0 H -13 M -13 -11 V 11 M -6 -6 V 6 M -6 0 H 5 M 12 0 q 6 -11 12 0 t 12 0 '+
   points.map(([x,y])=>'M '+x+' '+y+' H '+Math.sign(x)*48).join(' ');
 const iec=input===3;
 const outputGroups=['L','N'].map(contact=>terminals.flatMap((pin,i)=>pin.interface==='ups-ac-output'&&pin.id.endsWith('-'+contact)?[i]:[]));
 const outputOptions=entry.conditions.selectableOutputV??[entry.ratings.outputNominalV];
 sourceParts[id]={
   source:'AdigunPowerLab',revision:'826c065cd1a353fd086d76a6410095fffda4db46',discipline:'Electrical',
   category:'Power Supplies',family:entry.orderCode.startsWith('SMV')?'APC Easy UPS SMV':'APC Easy UPS SRV',manufacturer:entry.manufacturer,
   model:name,orderCode:entry.orderCode,short:entry.orderCode,prefix:'UPS',modelId:iec?'powerlab-apc-ups':undefined,pins:terminals.map(pin=>pin.id),terminals,
   wiring:iec?outputGroups:[],upsProfile:iec?{inputVoltage:entry.ratings.inputNominalV,frequencies:entry.conditions.inputFrequencyHz,
     outputVoltage:entry.ratings.outputNominalV,outputOptions,outputGroups}:undefined,
   fields:{marking:{type:'string',default:'',maximumLength:40},...(iec?{
     outputEnabled:{type:'choice',label:'Output',default:'true',choices:{true:'On',false:'Off'}},
     batteryAvailable:{type:'choice',label:'Simulated battery',default:'false',choices:{false:'Unavailable',true:'Available'}},
     outputVoltage:{type:'choice',label:'Output voltage',default:String(entry.ratings.outputNominalV),choices:Object.fromEntries(outputOptions.map(v=>[v,v+' V']))}
   }:{})},
   specifications:{...entry.ratings,...entry.conditions,Source:entry.source.url,'Source page':entry.source.pageLabel??entry.source.page},
   labels:points.map(([x,y],i)=>[terminals[i].label,x*.77,y-5]),previewBounds:[-reach-19,top-4,2*(reach+19),bottom-top+8].join(' '),
   documentation:iec?'Ideal AC output from nominal mains or an enabled simulated battery. Battery duration and transfer dynamics are outside the model.':
     'The source specifies hardwired inlet and outlet interfaces. Individual terminal positions and output simulation are outside this model.'
 };
 parts[id]=[name,entry.orderCode,path,points];
}
for(const entry of powerLabLinergy){
 const id='powerlab:'+entry.id,name=entry.manufacturer+' '+entry.orderCode+' · Linergy';
 const groups=new Map();
 entry.terminals.forEach((pin,i)=>{
   if(!groups.has(pin.group))groups.set(pin.group,[]);
   groups.get(pin.group).push(i);
 });
 const points=[],labels=[],paths=[],dots=[];
 const wiring=[...groups.values()];
 for(const [index,[group,pins]] of [...groups.entries()].entries()){
   const x=(index-Math.floor(groups.size/2))*160;
   const count=Math.ceil(pins.length/2),top=-Math.floor(count/2)*20;
   paths.push('M '+x+' '+top+' V '+(top+(count-1)*20));
   labels.push([group,x,top-14]);
   pins.forEach((pin,i)=>{
     const y=top+Math.floor(i/2)*20,side=i%2?1:-1,px=x+side*60;
     points[pin]=[px,y];
     paths.push('M '+x+' '+y+' H '+px);
     labels.push([String(i+1),px,y-4]);
     if(i%2===0)dots.push([x,y,2.5,'currentColor']);
   });
 }
 const xs=points.map(p=>p[0]),ys=points.map(p=>p[1]);
 const left=Math.min(...xs)-16,right=Math.max(...xs)+16,top=Math.min(...ys)-24,bottom=Math.max(...ys)+15;
 sourceParts[id]={
   source:'AdigunPowerLab',revision:'826c065cd1a353fd086d76a6410095fffda4db46',discipline:'Electrical',
   category:'Wiring & Cables',family:'Schneider Linergy '+(entry.function==='protective-earth-bar'?'PE bars':entry.function==='neutral-terminal-strip'?'neutral bars':'distribution blocks'),
   manufacturer:entry.manufacturer,model:name,orderCode:entry.orderCode,short:entry.orderCode,prefix:'X',modelId:'ideal-terminal-block',
   pins:entry.terminals.map(pin=>pin.id),terminals:entry.terminals.map(pin=>({...pin,label:pin.id,name:pin.connector})),
   wiring,labels,circles:dots,fields:{marking:{type:'string',default:'',maximumLength:40}},
   specifications:{...entry.ratings,...entry.conditions,Source:entry.source.url,'Source page':entry.source.pageLabel??entry.source.page},
   previewBounds:[left,top,right-left,bottom-top].join(' '),
   documentation:'Terminals in each documented group share one potential. Different groups remain isolated.'
 };
 parts[id]=[name,entry.orderCode,paths.join(' '),points];
}
for(const entry of powerLabPeTerminals){
 const id='powerlab:'+entry.id,name=entry.manufacturer+' '+entry.model+' · PE terminal';
 const points=entry.terminals.map((pin,i)=>pin.id==='rail-foot'?[0,60]:[i%2?60:-60,i<2?-20:20]);
 const paths=['M -33 -36 H 33 V 36 H -33 Z M 0 -20 V 60 M -17 36 H 17 M -11 42 H 11 M -5 48 H 5'];
 for(const [x,y] of points)if(x)paths.push('M '+x+' '+y+' H 0');
 sourceParts[id]={
   source:'AdigunPowerLab',revision:powerLabRevision,discipline:'Electrical',category:'Terminal Blocks',
   family:'Protective-earth terminals',manufacturer:entry.manufacturer,model:name,orderCode:entry.orderCode,short:entry.orderCode,prefix:'XPE',
   modelId:'ideal-terminal-block',pins:entry.terminals.map(pin=>pin.id),
   terminals:entry.terminals.map(pin=>({...pin,label:pin.id==='rail-foot'?'PE rail':pin.id.replace('clamp-',''),name:pin.connector})),
   wiring:[points.map((_,i)=>i)],fields:{marking:{type:'string',default:'',maximumLength:40}},
   specifications:{...entry.ratings,...entry.conditions,Source:entry.source.url,'Source page':entry.source.pageLabel??entry.source.page},
   labels:points.map(([x,y],i)=>[entry.terminals[i].id==='rail-foot'?'PE rail':entry.terminals[i].id.replace('clamp-',''),x||20,y-7]),
   previewBounds:'-77 -45 154 119',
   documentation:'All verified clamps share one potential with the conductive rail foot. Connect separate rail sections explicitly.'
 };
 parts[id]=[name,entry.orderCode,paths.join(' '),points];
 for(const existing of ['autocad:phoenix-contact-'+entry.orderCode,'sps:phoenix-contact:'+entry.orderCode]){
   if(sourceParts[existing])sourceParts[existing].libraryAliasOf=id;
 }
}
for(const entry of powerLabDcSources){
 const solar=entry.ratings.vmpV!==undefined;
 const id='powerlab:'+entry.id,name=entry.manufacturer+' '+entry.model;
 const points=entry.terminals.map(pin=>pin.id==='positive'?[-60,0]:pin.id==='negative'?[60,0]:[0,60]);
 const path=solar?'M -60 0 H -33 M 33 0 H 60 M -33 -24 H 33 V 24 H -33 Z M -11 -24 V 24 M 11 -24 V 24 M -33 -8 H 33 M -33 8 H 33 M 0 24 V 60':
   'M -60 0 H -18 M 18 0 H 60 M -18 -23 V 23 M -6 -13 V 13 M 6 -23 V 23 M 18 -13 V 13 M -48 -14 H -36 M -42 -20 V -8 M 36 -14 H 48';
 const voltage=solar?entry.ratings.vmpV:entry.ratings.nominalV;
 sourceParts[id]={
   source:'AdigunPowerLab',revision:'826c065cd1a353fd086d76a6410095fffda4db46',discipline:'Electrical',
   category:'Power Sources',family:solar?'Photovoltaic modules':'AGM batteries',manufacturer:entry.manufacturer,model:name,
   orderCode:entry.orderCode,short:entry.orderCode??entry.model,prefix:solar?'PV':'BAT',modelId:'powerlab-dc-source',dcNominalVoltage:voltage,
   pins:entry.terminals.map(pin=>pin.id),
   terminals:entry.terminals.map(pin=>({...pin,label:pin.id==='positive'?'+':pin.id==='negative'?'−':'Frame',name:pin.connector})),
   fields:{marking:{type:'string',default:'',maximumLength:40}},
   specifications:{...entry.ratings,...entry.conditions,Source:entry.source.url,'Source page':entry.source.pageLabel??entry.source.page},
   labels:solar?[['+',-47,-9],['−',47,-9],['Frame',22,52]]:[],previewBounds:solar?'-72 -35 144 109':'-72 -33 144 66',
   documentation:solar?'Ideal DC source initialized to the catalog maximum-power voltage. Frame is isolated. Irradiance and I–V behavior are outside the model.':
     'Ideal DC source initialized to the catalog nominal voltage. Charge state and battery discharge curves are outside the model.'
 };
 parts[id]=[name,voltage+' V',path,points];
}
for(const entry of powerLabInverters){
 const id='powerlab:'+entry.id,name=entry.manufacturer+' '+entry.model;
 const outlet=entry.terminals[2];
 const terminals=[...entry.terminals.slice(0,2).map(pin=>({...pin,label:pin.group,name:pin.connector})),
   ...['A','B','PE'].map(contact=>({...outlet,id:outlet.id+'-'+contact,label:'AC '+contact,name:outlet.connector+' · '+contact}))];
 const points=[[-60,-20],[-60,20],[60,-20],[60,20],[0,60]];
 const path='M -34 -35 H 34 V 35 H -34 Z M -34 35 L 34 -35 M -60 -20 H -34 M -60 20 H -34 M 34 -20 H 60 M 34 20 H 60 M 0 35 V 60 M -26 -18 H -10 M -26 -12 H -10 M 8 18 q 5 -8 10 0 t 10 0';
 const [minimum,maximum]=entry.conditions.inputRangeV, frequencies=entry.conditions.outputFrequencyHz;
 sourceParts[id]={
   source:'AdigunPowerLab',revision:'826c065cd1a353fd086d76a6410095fffda4db46',discipline:'Electrical',category:'Inverters',
   family:'Victron VE.Direct '+entry.ratings.outputNominalV+' V',manufacturer:entry.manufacturer,model:name,
   orderCode:entry.orderCode,short:entry.orderCode??entry.model,prefix:'INV',modelId:'powerlab-vedirect-inverter',pins:terminals.map(pin=>pin.id),terminals,
   inverterProfile:{minimumVoltageV:minimum,maximumVoltageV:maximum,voltage:entry.ratings.outputNominalV,frequencies},
   fields:{outputEnabled:{type:'choice',label:'Output',default:'true',choices:{true:'On',false:'Off'}},
     frequencyHz:{type:'choice',label:'Output frequency',default:String(frequencies[0]),choices:Object.fromEntries(frequencies.map(hz=>[hz,hz+' Hz']))},
     marking:{type:'string',default:'',maximumLength:40}},
   specifications:{...entry.ratings,...entry.conditions,Outlet:outlet.connector,Source:entry.source.url,'Source page':entry.source.pageLabel??entry.source.page},
   labels:points.map(([x,y],i)=>[terminals[i].label,x||20,y-7]),previewBounds:'-78 -45 156 119',
   documentation:'Ideal AC output from correctly polarized DC input within the documented range. A/B identify AC conductors without implying receptacle orientation or bonding. PE remains separate.'
 };
 parts[id]=[name,entry.ratings.outputNominalV+' V AC',path,points];
}
for(const entry of powerLabDownlights){
 const id='powerlab:'+entry.id,name=entry.manufacturer+' '+entry.model;
 const points=entry.terminals.length===2?[[-60,0],[60,0]]:entry.terminals.map((_,i)=>[i<2?-60:60,i%2?20:-20]);
 const path=(points.length===2?'M -60 0 H -29 M 29 0 H 60':'M -60 -20 H -21 M -60 20 H -21')+' M -14 -14 L 14 14 M -14 14 L 14 -14'+
   (points.length===4?' M 21 -20 H 60 M 21 20 H 60':'');
 sourceParts[id]={
   source:'AdigunPowerLab',revision:'826c065cd1a353fd086d76a6410095fffda4db46',discipline:'Electrical',
   category:'Lighting',family:entry.conditions.control==='DALI-2'?'Philips DALI downlights':'Philips switched downlights',
   manufacturer:entry.manufacturer,model:name,orderCode:entry.orderCode,short:entry.orderCode,prefix:'EL',modelId:'powerlab-downlight',
   pins:entry.terminals.map(pin=>pin.id),terminals:entry.terminals.map(pin=>({...pin,label:pin.group,name:pin.connector})),
   lightingSupply:{minimumVoltageV:entry.ratings.inputMinV,maximumVoltageV:entry.ratings.inputMaxV,frequencies:entry.conditions.frequencyHz},
   fields:{marking:{type:'string',default:'',maximumLength:40},
     ...(points.length===4?{lightCommand:{type:'choice',label:'Simulated light command',default:'true',choices:{true:'On',false:'Off'}}}:{})},
   specifications:{...entry.ratings,...entry.conditions,Source:entry.source.url,'Source page':entry.source.pageLabel??entry.source.page},
   circles:[[0,0,29,'none']],labels:points.map(([x,y],i)=>[entry.terminals[i].group,x*.86,y-6]),previewBounds:'-80 -38 160 76',
   documentation:'Ideal light state with a compatible AC supply. On DALI models, Properties sets a simulated light command. DALI communication is outside the model.'
 };
 parts[id]=[name,entry.orderCode,path,points];
}
for(const entry of powerLabPhaseRelays){
 const id='powerlab:'+entry.id,name=entry.manufacturer+' '+entry.orderCode+' · Phase monitor';
 const count=entry.ratings.changeoverContacts;
 const points=entry.terminals.map((_,i)=>i<3?[-80,(i-1)*20]:[80,(i-3-1)*20]);
 const bottom=count===2?90:36;
 const path='M -46 -38 H 46 V '+bottom+' H -46 Z M -29 -13 q 5 -9 10 0 t 10 0 '+points.map(([x,y])=>
   'M '+x+' '+y+' H '+Math.sign(x)*46).join(' ');
 const released=[],energized=[],contactPaths={released:'',energized:''};
 for(let i=0;i<count;i++){
   const j=3+i*3,y=points[j][1];
   released.push([j,j+1]);energized.push([j,j+2]);
   contactPaths.released+=' M 46 '+y+' H 6 L 46 '+points[j+1][1];
   contactPaths.energized+=' M 46 '+y+' H 6 L 46 '+points[j+2][1];
 }
 sourceParts[id]={
   source:'AdigunPowerLab',revision:'826c065cd1a353fd086d76a6410095fffda4db46',discipline:'Electrical',category:'Protection Devices',
   family:'Schneider RM17 phase monitors',manufacturer:entry.manufacturer,model:name,orderCode:entry.orderCode,short:entry.orderCode,
   prefix:'K',modelId:'powerlab-phase-relay',pins:entry.terminals.map(pin=>pin.id),
   terminals:entry.terminals.map(pin=>({...pin,label:pin.id.toUpperCase(),name:pin.group})),
   phaseRating:{min:entry.ratings.voltageMinV,max:entry.ratings.voltageMaxV},
   switchedContacts:{released,energized},contactPaths,fields:{marking:{type:'string',default:'',maximumLength:40}},
   specifications:{...entry.ratings,...entry.conditions,Source:entry.source.url,'Source page':entry.source.pageLabel??entry.source.page},
   labels:points.map(([x,y],i)=>[entry.terminals[i].id.toUpperCase(),x*.85,y-6]),previewBounds:'-96 -48 192 '+(bottom+57),
   documentation:'Ideal changeover switching with all three phases present, correct phase sequence and catalog-range line voltage. Timing, asymmetry and regeneration are outside the model.'
 };
 parts[id]=[name,entry.orderCode,path,points];
}
for(const entry of powerLabWegMotors){
 const id='powerlab:'+entry.id,name=entry.manufacturer+' '+entry.model;
 const sideCount=Math.ceil(entry.terminals.length/2);
 const points=entry.terminals.map((_,i)=>[i<sideCount?-80:80,(i%sideCount-Math.floor(sideCount/2))*20]);
 const top=points[0][1]-16,bottom=points[sideCount-1][1]+16;
 const path='M -42 '+top+' H 42 V '+bottom+' H -42 Z '+points.map(([x,y])=>'M '+x+' '+y+' H '+Math.sign(x)*42).join(' ');
 const operating=entry.ratings.operatingPoints[0];
 sourceParts[id]={
   source:'AdigunPowerLab',revision:'826c065cd1a353fd086d76a6410095fffda4db46',discipline:'Electrical',category:'Motors',
   family:'WEG W22 NEMA terminal boards',manufacturer:entry.manufacturer,model:name,orderCode:entry.orderCode,short:entry.orderCode,prefix:'M',
   modelId:'ideal-terminal-block',pins:entry.terminals.map(pin=>pin.id),
   terminals:entry.terminals.map(pin=>({...pin,label:pin.group,name:pin.connector})),
   wiring:[],fields:{marking:{type:'string',default:'',maximumLength:40}},
   specifications:{...entry.ratings,...entry.conditions,
     'Rated operating points':operating.lineVoltageV.map((voltage,i)=>voltage+' V / '+operating.lineCurrentA[i]+' A').join(' · '),
     'Rated speed':{value:operating.speedRpm,unit:'rpm'},
     Source:entry.source.url,'Source page':entry.source.page,
     'Additional documented operating points':entry.referenceOperatingPoints,
     'Article datasheet':entry.source.supplemental?.[0]?.url},
   circles:[[0,0,23,'none']],labels:[['M 3~',0,4],...points.map(([x,y],i)=>[entry.terminals[i].group,x*.87,y-5])],
   previewBounds:'-96 '+(top-5)+' 192 '+(bottom-top+10),
   documentation:'The recorded NEMA leads can be wired individually. Winding links and operating simulation require the model-specific connection diagram.'
 };
 parts[id]=[name,entry.orderCode,path,points];
}
for(const entry of powerLabStamford){
 const id='powerlab:'+entry.id,name=entry.manufacturer+' '+entry.model;
 const avr=entry.id==='stamford:as480',sideCount=entry.terminals.length/2;
 const points=entry.terminals.map((_,i)=>[i<sideCount?-80:80,(i%sideCount-Math.floor(sideCount/2))*20]);
 const top=points[0][1]-20,bottom=points[sideCount-1][1]+20;
 const path='M -43 '+top+' H 43 V '+bottom+' H -43 Z '+points.map(([x,y])=>
   'M '+x+' '+y+' H '+Math.sign(x)*43).join(' ')+(avr?' M -32 13 L 32 -13':'');
 sourceParts[id]={
   source:'AdigunPowerLab',revision:'826c065cd1a353fd086d76a6410095fffda4db46',discipline:'Electrical',
   category:avr?'Generator Controls':'Alternators',family:avr?'Stamford AVR':'Stamford winding 311',manufacturer:entry.manufacturer,
   model:name,orderCode:entry.orderCode,short:entry.orderCode??entry.model,prefix:avr?'AVR':'G',modelId:avr?'powerlab-as480':'ideal-terminal-block',
   pins:entry.terminals.map(pin=>pin.id),terminals:entry.terminals.map(pin=>({...pin,label:pin.group,name:pin.connector})),
   avrProfile:avr?{points:entry.ratings.outputVoltagePoints,frequencies:entry.conditions.supplyFrequencyHz}:undefined,
   fields:{marking:{type:'string',default:'',maximumLength:40}},
   specifications:{...entry.ratings,...entry.conditions,Source:entry.source.url,'Source page':entry.source.pageLabel??entry.source.page},
   circles:avr?[]:[[0,0,25,'none']],
   labels:[[avr?'AVR':'G 3~',0,4],...points.map(([x,y],i)=>[entry.terminals[i].group,x*.86,y-5])],
   previewBounds:'-99 '+(top-8)+' 198 '+(bottom-top+16),
   documentation:avr?'Simulates the two catalog AC-to-field-voltage reference points. Field current, feedback and regulation are outside the model.':
     'The documented stator leads are wireable individually. Internal winding behavior and alternator regulation are outside the model.'
 };
 parts[id]=[name,entry.orderCode??'',path,points];
}
for(const record of powerLabFeedThrough){
 const id='autocad:phoenix-contact-'+record.orderCode;
 const match=sourceParts[id];
 const groups=new Set(record.terminals.map(pin=>pin.group));
 if(!match||match.manufacturer!==record.manufacturer||match.model!==record.model||
    match.terminals.length!==record.terminals.length||groups.size!==1||match.wiring.length!==1||
    match.wiring[0].length!==record.terminals.length||!record.terminals.every((_,index)=>match.wiring[0].includes(index))){
   throw Error('PowerLab terminal drawing mismatch: '+record.orderCode);
 }
 match.secondarySource={
   name:'AdigunPowerLab',revision:powerLabRevision,
   source:record.source,readiness:record.readiness,terminals:record.terminals
 };
 match.specifications={...match.specifications,'PowerLab catalog':{
   nominalVoltage:{value:record.ratings.voltageV,unit:'V'},
   nominalCurrent:{value:record.ratings.ratedCurrentA,unit:'A'},
   crossSection:{value:record.ratings.crossSectionMm2,unit:'mm²'},
   standard:{value:record.conditions.connectionStandard},color:{value:record.conditions.color},
   connection:{value:record.connection}
 }};
 const alias='powerlab:phoenix-contact:'+record.orderCode;
 sourceParts[alias]={
   ...match,source:'AdigunPowerLab',revision:powerLabRevision,libraryAliasOf:id,
   secondarySource:undefined,datasheet:record.source.url,
   terminals:record.terminals.map((terminal,index)=>({...match.terminals[index],...terminal}))
 };
 parts[alias]=parts[id];
}
for(const entry of eplanFeedThrough){
 const canonical='autocad:phoenix-contact-'+entry.order;
 const match=sourceParts[canonical];
 if(!match||match.manufacturer!=='Phoenix Contact'||match.model!==entry.name||match.pins.length!==2||
   match.wiring.length!==1||!match.wiring[0].includes(0)||!match.wiring[0].includes(1))throw Error('Eplan terminal mapping mismatch: '+entry.order);
 const revision='b28eb02ab9dd15625f929ef5dbc4e6089f4bdf94';
 const evidence={name:'adigunEplanAI',revision,reviewedOn:entry.reviewedOn,source:entry.source};
 match.secondarySource=evidence;
 match.specifications={...match.specifications,'EplanAI catalog':{
   ...entry.ratings,dimensionsMm:entry.dimensionsMm,mountedDepthsMm:entry.mountedDepthsMm,source:entry.source
 }};
 const alias='eplan:'+entry.id;
 sourceParts[alias]={...match,source:evidence.name,revision,libraryAliasOf:canonical,secondarySource:undefined,datasheet:entry.source};
 parts[alias]=parts[canonical];
}
export const snap = n => Math.round(n/20)*20;
export const snapped = ({x,y}) => ({x:snap(x),y:snap(y)});
registerEplanSymbols(parts,sourceParts,snap);
// AdigunSimulator core.mjs and schematic-primitive-svg.mjs, revision 35e9dee2a628e47568270b56251c8bd4d6b07563.
{
 const type='simulator:power.ac-source';
 sourceParts[type]={source:'AdigunSimulator',revision:'35e9dee2a628e47568270b56251c8bd4d6b07563',
   discipline:'Electronics',category:'Power supplies',family:'AC sources',model:'AC voltage source',short:'AC source',prefix:'V',
   modelId:'simulator-linear-ac-source',pins:['+','-'],
   terminals:[{id:'+',label:'Positive',kind:'power'},{id:'-',label:'Return',kind:'power'}],
   fields:{frequencyHz:{type:'number',label:'Frequency (Hz)',default:1000,min:0.000001}},
   previewBounds:'-70 -50 140 100',
   documentation:'Single-frequency AC for linear RLC networks. Set amplitude in Value and frequency in Properties.'};
 parts[type]=['AC voltage source','1 V',
   'M -60 0 H -39 M 39 0 H 60 M 39 0 A39 39 0 1 0 -39 0 A39 39 0 1 0 39 0 M -25 0 C -17 -28 -7 -28 0 0 C 8 28 17 28 25 0',[[-60,0],[60,0]]];
}
{
 const type='simulator:diode.bridge-ideal',pins=['AC1','AC2','POS','NEG'];
 sourceParts[type]={source:'AdigunSimulator',revision:'35e9dee2a628e47568270b56251c8bd4d6b07563',
   discipline:'Electronics',category:'Diodes',family:'Rectifiers',model:'Ideal bridge rectifier',short:'Bridge',prefix:'BR',
   modelId:'simulator-diode-bridge',pins,terminals:pins.map(id=>({id,label:id,kind:'power'})),
   previewBounds:'-90 -90 180 180',
   documentation:'Full-wave rectifier. Value sets the forward drop per diode.'};
 const diode='M -42.426 0 L -10 0 M 10 0 L 42.426 0 M -10 -9 L -10 9 L 10 0 Z M 10 -11 L 10 11';
 const artwork=[-45,-135,-135,-45].map((angle,index)=>{
   const [x,y]=[[-30,-30],[30,-30],[-30,30],[30,30]][index];
   const radians=angle*Math.PI/180;
   return diode.replace(/(-?[\d.]+) (-?[\d.]+)/g,(_,a,b)=>
     (x+a*Math.cos(radians)-b*Math.sin(radians)).toFixed(2)+' '+(y+a*Math.sin(radians)+b*Math.cos(radians)).toFixed(2));
 });
 parts[type]=['Ideal bridge rectifier','0.7 V',
   'M -80 0 H -60 M 60 0 H 80 M 0 -80 V -60 M 0 60 V 80 '+artwork.join(' '),
   [[-80,0],[80,0],[0,-80],[0,80]]];
}
for(const [id,name,prefix,category,value] of [
 ['diode.zener-ideal','Zener shunt diode','DZ','Diodes','Vz 5.1 V; Pmax 0.5 W'],
 ['protection.tvs-ideal','TVS clamp diode','D','Protection and related devices','Vclamp 18 V; Pmax 12 W; Emax 0.01 J']
]){
 const type='simulator:'+id,pins=['K','A'];
 sourceParts[type]={source:'AdigunSimulator',revision:'35e9dee2a628e47568270b56251c8bd4d6b07563',
   discipline:'Electronics',category,family:'Voltage clamps',model:name,short:name,prefix,
   modelId:'simulator-clamp-diode',pins,terminals:[{id:'K',label:'Cathode',kind:'power'},{id:'A',label:'Anode',kind:'power'}],
   previewBounds:'-70 -42 140 84',
   documentation:'Piecewise voltage clamp with forward conduction and reverse breakdown. Power and energy limits report warnings; heating and damage are outside the model.'};
 parts[type]=[name,value,'M -60 0 H -18 M 18 0 H 60 M 18 -22 V 22 L -18 0 Z M -28 -24 H -18 V 24 H -8',[[-60,0],[60,0]]];
}
for(const [id,name,prefix,category,modelId,value,pins,path,documentation] of [
 ['passive.ntc-thermistor','NTC thermistor','TH','Sensors','simulator-ntc-beta','R25 10 kΩ; B 3950 K; temp 25 °C',['1','2'],
   'M -60 0 H -24 M 24 0 H 60 M -24 -12 H 24 V 12 H -24 Z M -40 18 H -30 L 35 -24',
   'Beta-law resistance at the temperature in Value. Self-heating, tolerance and thermal response are outside this model.'],
 ['passive.potentiometer','Two-terminal rheostat','RP','Passive components','simulator-rheostat','Rmax 10 kΩ; position 50%',['1','2'],
   parts.R[2]+' M -23 28 L 23 -18 M 23 -18 L 10 -16 M 23 -18 L 21 -5',
   'Effective resistance is Rmax times position. Edit both in Value.'],
 ['instrument.voltmeter','DC voltmeter','M','Instruments','simulator-dc-voltmeter','DC',['+','-'],
   'M -60 0 H -29 M 29 0 H 60 M 29 0 A29 29 0 1 0 -29 0 A29 29 0 1 0 29 0 M -12 -13 L 0 13 L 12 -13',
   'Ideal voltmeter. Reads the difference between its two terminals without loading the circuit.']
]){
 const type='simulator:'+id;
 sourceParts[type]={source:'AdigunSimulator',revision:'35e9dee2a628e47568270b56251c8bd4d6b07563',discipline:'Electronics',
   category,family:category,model:name,short:name,prefix,modelId,pins,
   terminals:pins.map(id=>({id,label:id,kind:'passive',direction:'bidirectional'})),
   previewBounds:'-70 -45 140 90',documentation};
 parts[type]=[name,value,path,[[-60,0],[60,0]]];
}
{
 const type='simulator:power.pwm-source',pins=['+','-'];
 sourceParts[type]={source:'AdigunSimulator',revision:'35e9dee2a628e47568270b56251c8bd4d6b07563',
   discipline:'Electronics',category:'Power supplies',family:'Control sources',model:'PWM control source',
   short:'PWM source',prefix:'PWM',modelId:'simulator-pwm-source',pins,
   terminals:[{id:'+',label:'Positive',kind:'power'},{id:'-',label:'Return',kind:'power'}],
   previewBounds:'-70 -50 140 100',
   documentation:'Set frequency, duty and high voltage in Value. The DC run solves each switching state and reports the period average for circuits without energy storage.'};
 parts[type]=['PWM control source','1 kHz, 50%, 5 V',
   'M -60 0 H -39 M 39 0 H 60 M 39 0 A39 39 0 1 0 -39 0 A39 39 0 1 0 39 0 M -25 13 H -9 V -15 H 12 V 13 H 26',[[-60,0],[60,0]]];
}
{
 const source={source:'AdigunSimulator',revision:'35e9dee2a628e47568270b56251c8bd4d6b07563'};
 const twoPins=pins=>pins.map(id=>({id,label:id,kind:'power',direction:'bidirectional'}));
 const offsets=[[-60,0],[60,0]];
 for(const [id,name,prefix,value,path] of [
   ['power.usb-source','USB 5 V supply','USB','5 V',parts.V[2]],
   ['power.rechargeable-battery','Rechargeable battery','BAT','3.7 V',
     'M -60 0 H -12 M 10 0 H 60 M -12 -32 V 32 M 10 -16 V 16 M -32 -28 H -20 M -26 -34 V -22']
 ]){
   const type='simulator:'+id,pins=['+','-'];
   sourceParts[type]={...source,discipline:'Electrical',category:'Power supplies',family:'DC sources',
     model:name,short:name,prefix,modelId:'simulator-fixed-dc-source',pins,terminals:twoPins(pins),
     previewBounds:'-70 -50 140 100',documentation:'Ideal fixed-voltage DC source. Set the voltage in Value.'};
   parts[type]=[name,value,path,offsets];
 }
 const header='simulator:connector.usb-led-power-input-2',headerPins=['VUSB','GND'];
 sourceParts[header]={...source,discipline:'Electronics',category:'Connectors and interconnects',family:'Power inputs',
   model:'2-pin low-voltage USB power input',short:'USB input',prefix:'J',modelId:'ideal-terminal-block',
   pins:headerPins,terminals:twoPins(headerPins),wiring:[],labels:[['VUSB',-47,-10],['GND',47,-10]],
   previewBounds:'-70 -40 140 80',documentation:'Two separate terminal connections for USB power and ground.'};
 parts[header]=['2-pin low-voltage USB power input','5 V USB supply breakout; Samtec TSW-102-07-T-S; 2.54 mm',
   'M -60 0 H -15 M 15 0 H 60 M -27 -22 H 27 V 22 H -27 Z M -15 -5 V 5 M 15 -5 V 5',offsets];
 const fuse='simulator:protection.ptc-polyfuse',fusePins=['1','2'];
 sourceParts[fuse]={...source,discipline:'Electronics',category:'Protection and related devices',family:'Resettable fuses',
   model:'Resettable PTC fuse',short:'PTC fuse',prefix:'F',modelId:'simulator-cold-ptc',pins:fusePins,terminals:twoPins(fusePins),
   previewBounds:'-70 -39 140 78',documentation:'Uses Rcold in Value and reports current above Ihold. Temperature and tripping are outside this model.'};
 parts[fuse]=['Resettable PTC fuse','Ihold 0.5 A; Rcold 0.1 Ω',
   'M -60 0 H -27 M 27 0 H 60 M -27 -11 H 27 V 11 H -27 Z M -33 17 L 33 -17',offsets];
}
for(const [id,name,prefix,category,modelId,value,pins,offsets,path,documentation] of [
 ['power.solar-cell','Solar cell','PV','Power supplies','simulator-linear-solar','Voc 6 V; Isc 100 mA; Light 100%',['+','-'],[[-60,0],[60,0]],
   'M -60 0 H -15 M 14 0 H 60 M -15 -33 V 33 M 14 -19 V 19 M -32 -37 L -20 -25 M -24 -45 L -12 -33',
   'Linear current–voltage estimate from Voc and Isc. Optional Light in Value scales both.'],
 ['passive.ldr','Photoresistor','R','Passive components','simulator-light-resistor','Rbright 10 kΩ; Rdark 1 MΩ; light 100%',['1','2'],[[-60,0],[60,0]],
   'M -60 0 H -23 M 23 0 H 60 M -23 -12 H 23 V 12 H -23 Z M -33 -43 L -16 -26 M -17 -45 L 0 -28',
   'Resistance interpolates logarithmically between Rbright and Rdark using the light percentage.'],
 ['diode.schottky','Schottky diode','D','Diodes','simulator-schottky-dc','Vf 0.3 V',['A','K'],[[-60,0],[60,0]],
   'M -60 0 H -18 M 18 0 H 60 M -18 -22 V 22 L 18 0 Z M 9 -16 V -24 H 18 V 24 H 27 V 16',
   'Piecewise DC forward-drop estimate. Set Vf in Value.'],
 ['active.npn-small-signal','NPN bipolar transistor','Q','Transistors','simulator-source-npn','β 100; VBE 0.7 V; VCEsat 0.2 V',['B','C','E'],[[-60,0],[60,-40],[60,40]],
   'M -60 0 H -18 M -18 -27 V 27 M -18 -13 L 22 -40 H 60 M -18 13 L 22 40 H 60 M 4 22 L 15 35 L -2 32',
   'Editable current gain, base-emitter drop and saturation voltage. AC analysis linearizes a forward-active DC bias point.'],
 ['active.nmos-switch','N-channel MOSFET switch','Q','Transistors','simulator-ideal-nmos','Vth 2.0 V',['G','D','S'],[[-60,0],[60,-40],[60,40]],
   'M -60 0 H -12 M -12 -24 V 24 M 0 -25 V -12 M 0 -6 V 6 M 0 12 V 25 M 0 -18 H 28 V -40 H 60 M 0 18 H 28 V 40 H 60 M 0 0 H 18 L 11 -6 M 18 0 L 11 6',
   'Ideal DC switch controlled by gate-to-source voltage. Set Vth and optional RdsOn in Value.'],
 ['active.pmos-high-side-ideal','P-channel high-side MOSFET','Q','Transistors','simulator-ideal-pmos','Vth 2.0 V; RdsOn 0.1 Ω; |VGS|max 20 V',['G','D','S'],[[-60,0],[60,40],[60,-40]],
   'M -60 0 H -24 M -12 -24 V 24 M -12 0 A6 6 0 1 0 -24 0 A6 6 0 1 0 -12 0 M 0 -25 V -12 M 0 -6 V 6 M 0 12 V 25 M 0 -18 H 28 V -40 H 60 M 0 18 H 28 V 40 H 60 M 0 0 H 18 M 0 0 L 7 -6 M 0 0 L 7 6',
   'Ideal DC high-side switch controlled by source-to-gate voltage. Edit the threshold, on-resistance, and gate-source limit in Value.']
]){
 const type='simulator:'+id;
 sourceParts[type]={source:'AdigunSimulator',revision:'35e9dee2a628e47568270b56251c8bd4d6b07563',discipline:'Electronics',
   category,family:category,model:name,short:name,prefix,modelId,pins,
   terminals:pins.map(id=>({id,label:id,kind:'power',direction:'bidirectional'})),
   labels:pins.map((id,i)=>[id,offsets[i][0]*.78,offsets[i][1]-8]),previewBounds:'-70 -55 140 110',documentation};
 parts[type]=[name,value,path,offsets];
}
for(const [id,name,value] of [
 ['passive.electrolytic-capacitor','Polarized electrolytic capacitor','10 µF; 16 V'],
 ['passive.supercapacitor','Supercapacitor','C 1 F; Vstart 4.7 V; Vmin 3 V; Vmax 5 V']
]){
 const type='simulator:'+id;
 sourceParts[type]={source:'AdigunSimulator',revision:'35e9dee2a628e47568270b56251c8bd4d6b07563',discipline:'Electronics',
   category:'Passive components',family:'Polarized capacitors',model:name,short:id.endsWith('supercapacitor')?'Supercapacitor':'Electrolytic',
   prefix:'C',modelId:'simulator-polarized-capacitor',pins:['+','-'],
   terminals:[{id:'+',label:'Positive',kind:'power'},{id:'-',label:'Negative',kind:'power'}],
   fields:{ratedVoltageV:{type:'number',label:'Override rated voltage (V)',default:'',min:0.1}},
   previewBounds:'-70 -47 140 86',
   documentation:'At steady DC the capacitor is an open circuit. Results check polarity and the optional voltage rating. Charge and discharge timing are outside this model.'
 };
 parts[type]=[name,value,'M -60 0 H -8 M -8 -29 V 29 M 8 -29 V 29 M 8 0 H 60 M -40 -17 H -24 M -32 -25 V -9',[[-60,0],[60,0]]];
}
for(const [color,voltage,light] of [['red','2.0','#ff5159'],['green','2.1','#44ef85'],['yellow','2','#ffd94f']]){
 const type='simulator:diode.led-'+color,name=color[0].toUpperCase()+color.slice(1)+' LED';
 const body=['path',{d:'M -60 0 H -18 M 18 0 H 60 M -18 -22 V 22 L 18 0 Z M 18 -24 V 24'}];
 const arrows='M 12 -42 L 24 -54 M 18 -32 L 32 -46';
 const tips='M 24 -54 L 22 -46 L 16 -52 Z M 32 -46 L 24 -44 L 30 -52 Z';
 const artwork=tint=>[body,['path',{d:arrows,stroke:tint}],['path',{d:tips,fill:tint,stroke:tint}]];
 sourceParts[type]={
   source:'AdigunSimulator',revision:'35e9dee2a628e47568270b56251c8bd4d6b07563',discipline:'Electronics',
   category:'Diodes',family:'Light-emitting diodes',model:name,short:name,prefix:'D',modelId:'simulator-led-dc',
   pins:['A','K'],terminals:[{id:'A',label:'Anode',kind:'power'},{id:'K',label:'Cathode',kind:'power'}],
   artwork:artwork('currentColor'),energizedArtwork:artwork(light),previewBounds:'-70 -65 140 100',
   documentation:'Piecewise DC forward-drop model. Set Vf in Value. Forward series resistance is 1 mΩ; reverse breakdown and thermal effects are outside the model.'
 };
 parts[type]=[name,'Vf '+voltage+' V','',[[-60,0],[60,0]]];
}
{
 const provenance={source:'AdigunSimulator',revision:'35e9dee2a628e47568270b56251c8bd4d6b07563',
   discipline:'Electronics',category:'Switches & Pushbuttons',family:'Manual controls',prefix:'SW',modelId:'ideal-terminal-block'};
 const terminals=pins=>pins.map(id=>({id,label:id,kind:'passive',direction:'bidirectional'}));
 const momentary='simulator:input.pushbutton',selector='simulator:input.spdt-switch';
 sourceParts[momentary]={...provenance,model:'Momentary pushbutton',short:'Pushbutton',
   pins:['1','2'],terminals:terminals(['1','2']),normallyClosed:false,wiring:[[0,1]],
   knife:{open:'M -22 0 L 18 -20',closed:'M -22 0 H 22'},
   circles:[[-22,0,4,'currentColor'],[22,0,4,'currentColor']],
   fields:{pressed:{type:'choice',label:'Initial position',default:'false',choices:{false:'Released',true:'Pressed'}}},
   previewBounds:'-70 -49 140 74',documentation:'Ideal normally open contact. Hold the button in Properties during simulation to close the contact.'
 };
 parts[momentary]=['Momentary pushbutton','Normally open','M -60 0 H -22 M 22 0 H 60 M 0 -26 V -40 M -10 -40 H 10',[[-60,0],[60,0]]];
 const base='M -60 0 H -28 M 26 -20 H 60 M 26 20 H 60';
 sourceParts[selector]={...provenance,model:'SPDT switch',short:'SPDT switch',
   pins:['COM','A','B'],terminals:terminals(['COM','A','B']),wiring:[],
   switchingSequence:[[[0,1]],[[0,2]]],
   switchingPaths:[base+' M -28 0 L 26 -20',base+' M -28 0 L 26 20'],
   circles:[[-28,0,4,'currentColor'],[26,-20,4,'currentColor'],[26,20,4,'currentColor']],
   fields:{switchingStep:{type:'choice',label:'Contact position',default:'1',choices:{1:'A',2:'B'}}},
   labels:[['COM',-50,-9],['A',50,-29],['B',50,34]],previewBounds:'-70 -43 140 88',
   documentation:'Ideal changeover. Only the selected throw is connected to COM.'
 };
 parts[selector]=['SPDT switch','Position A',base,[[-60,0],[60,-20],[60,20]]];
}
for(const [id,baseId,name,propertiesSchema,standards] of electroCadImportProfiles){
 const type='electrocad:'+id,baseType='electrocad:'+baseId,base=sourceParts[baseType];
 const {manufacturer,datasheet,...symbol}=base;
 const fields=Object.fromEntries(Object.entries(propertiesSchema).map(([field,value])=>{
   const original=base.fields[field]??{};
   const fieldType=typeof value==='boolean'||original.choices&&Object.hasOwn(original.choices,String(value))?'choice':
     typeof value==='number'?'number':'string';
   const schema={...original,type:fieldType,default:fieldType==='choice'?String(value):value};
   if(fieldType==='choice')schema.choices=original.choices??{true:'Yes',false:'No'};
   if(fieldType==='number'&&schema.min!==undefined)schema.min=Math.min(schema.min,value);
   return [field,schema];
 }));
 sourceParts[type]={...symbol,model:name,short:name,fields,specifications:propertiesSchema,evidence:standards,importOnly:true,
   documentation:'ElectroCAD project profile. Ratings of 0 are unset. Enter the actual device ratings before running calculations that need them.'};
 parts[type]=[name,'',parts[baseType][2],parts[baseType][3]];
}
const customSymbolType='electrocad:user.drawn-symbol';
parts[customSymbolType]=['User-drawn symbol','','',[]];
export const linearDimensionType='drafting:linear-dimension';
parts[linearDimensionType]=['Linear dimension','','',[]];
sourceParts[linearDimensionType]={
 source:'AdigunMultiEditor',discipline:'Engineering',category:'Drafting',family:'Dimensions',
 model:'Linear dimension',short:'Dimension',prefix:'DIM',logical:true,terminals:[],pins:[],
 fields:{
   deltaX:{type:'number',label:'Horizontal offset (px)',default:120,integer:true,min:-100000,max:100000},
   deltaY:{type:'number',label:'Vertical offset (px)',default:0,integer:true,min:-100000,max:100000},
   Caption:{type:'string',label:'Prefix',default:'',maximumLength:80}
 },
 previewBounds:'-10 -40 140 70'
};
export const pinOffsets=p=>{
 if(p.type===autosizeTextType){
  const half=autosizeTextLayout(p.properties).width/2;
  return [[-half,0],[half,0]];
 }
 return p.type===customSymbolType?
 (p.customTerminals??[]).map(({x,y})=>[x,y]):parts[p.type][3]??[[-60,0],[60,0]];
};
export const pin = (p,i) => {
 let [x,y]=pinOffsets(p)[i];
 x*=p.fx||1; y*=p.fy||1;
 const angle=(p.r||0)*Math.PI/180;
 return {x:p.x+Math.round(x*Math.cos(angle)-y*Math.sin(angle)),y:p.y+Math.round(x*Math.sin(angle)+y*Math.cos(angle))};
};
export const route = (a,b,bend) => [a,bend?{x:a.x,y:b.y}:{x:b.x,y:a.y},b];
export const endpoint = (doc,a) => a.part ? pin(doc.parts.find(p=>p.id===a.part),a.pin) : a;
export function geometry(doc,w){
 const stops=[endpoint(doc,w.a),...(w.via||[]),endpoint(doc,w.b)];
 const relationship=w.style?.relationship;
 const elbow=Object.hasOwn(drawsheetElbows,relationship)?drawsheetElbows[relationship]:null;
 if(elbow&&stops.length===2)return elbowRoute(stops[0],stops[1],elbow.axis,snap);
 return stops.slice(1).flatMap((b,i)=>route(stops[i],b,w.bend).slice(i?1:0));
}
export const relayEnergized=properties=>String(properties?.energized)==='true';
export function switchedContactState(source,properties,runtime){
 if(source.modelId==='catalog-on-delay-timer'){
   const elapsed=properties?.elapsedSeconds??source.fields.elapsedSeconds.default;
   const delay=properties?.delaySeconds??source.fields.delaySeconds.default;
   return String(properties?.energized??false)==='true'&&elapsed!==''&&delay!==''&&
     Number.isFinite(Number(elapsed))&&Number.isFinite(Number(delay))&&Number(delay)>=0&&Number(elapsed)>=Number(delay);
 }
 if(source.contactStateProperty)return runtime===true||String(properties?.[source.contactStateProperty])==='true';
 return runtime??relayEnergized(properties);
}
export function fusePoleClosed(properties,pole){
 return String(properties?.fuseHealthy??true)==='true'&&String(properties?.['fuseL'+pole+'Open'])!=='true';
}
export function conductiveGroups(part,relayStates){
 const definition=sourceParts[part.type];
 if(definition?.proximitySwitch){
   if(relayStates?.get(part.id)!==true)return [];
   const {positive,output}=definition.proximitySwitch;
   return [[positive,output].map(id=>definition.terminals.findIndex(pin=>pin.id===id))];
 }
 if(definition?.starDeltaTimer){
   const stage=relayStates?.get(part.id);
   return stage==='star'||stage==='delta'?[definition.starDeltaTimer[stage]]:[];
 }
 if(definition?.reversingStarter){
   const state=relayStates?.get(part.id);
   if(state==='fault')return [[12,14]];
   const phase=state==='forward'||state==='reverse'?definition.reversingStarter[state]:[];
   return [[12,13],...phase];
 }
 if(definition?.outputModule){
   const {supplyPositive,supplyNegative,outputPins,commonPins,pushPull}=definition.outputModule;
   const state=relayStates?.get(part.id)??0;
   const indexOf=id=>definition.terminals.findIndex(pin=>pin.id===id);
   const channels=Object.entries(outputPins);
   const drivesLow=pushPull&&Boolean(state&(1<<channels.length));
   const switched=channels.flatMap(([channel,id],index)=>{
     const high=Boolean(state&(1<<index));
     if(!high&&!drivesLow)return [];
     const common=high?(commonPins?.[channel]??supplyPositive):supplyNegative;
     return [[indexOf(common),indexOf(id)]];
   });
   return [...(definition.wiring??[]),...switched];
 }
 if(definition?.modelId==='sps-digital-control'&&relayStates?.get(part.id)===true){
   const positive=definition.pins.indexOf('L+');
   return definition.digitalOutputs.filter(pin=>String(part.properties?.['force'+pin])==='true')
     .map(pin=>[positive,definition.pins.indexOf(pin)]);
 }
 if(definition?.modelId==='eplan-digital-io'){
   const rail=definition.wiring[definition.lowSide?1:0]?.[0];
   const forced=relayStates?.get(part.id)===true?definition.digitalOutputs.filter(pin=>String(part.properties?.['force'+pin])==='true'):[];
   return [...definition.wiring,...forced.map(pin=>[rail,definition.pins.indexOf(pin)])];
 }
 const indicator=definition?.fuseIndicator;
 if(definition?.fuseSocketPairs){
   return [...definition.wiring,...definition.fuseSocketPairs.filter((_,index)=>part.properties?.['fusePole'+(index+1)]==='intact')];
 }
 if(definition?.modelId==='ideal-fuse-link'){
   const operated=String(part.properties?.switchingStep)==='2';
   const groups=operated?[]:[[0,1]];
   if(indicator)groups.push([indicator.common,operated?indicator.normallyOpen:indicator.normallyClosed]);
   return groups;
 }
 if(indicator)return [[indicator.common,String(part.properties?.switchingStep)==='2'?indicator.normallyOpen:indicator.normallyClosed]];
 if(definition?.switchingSequence){
   const coilId=definition.fields?.linkedCoilId&&part.properties?.linkedCoilId;
   const step=coilId?(relayStates?.get(coilId)===true?1:0):Number(part.properties?.switchingStep??1)-1;
   return [...definition.wiring,...(definition.switchingSequence[step]??[])];
 }
 if(definition?.modelId==='catalog-fuse-switch')return [1,2,3].filter(pole=>fusePoleClosed(part.properties,pole)).map(pole=>[pole-1,pole+2]);
 if(!definition||(definition.knife&&!contactsClosed(definition,part.properties,relayStates?.get(part.id))))return [];
 const relay=definition.changeover;
 const active=switchedContactState(definition,part.properties,relayStates?.get(part.id));
 return relay?[[relay.common,active?relay.normallyOpen:relay.normallyClosed]]:
   definition.switchedContacts?.[active?'energized':'released']??definition.wiring??[];
}
export function nets(doc,relayStates){
 const parents=new Map();
 const root=k=>{if(!parents.has(k))parents.set(k,k);while(parents.get(k)!==k)k=parents.get(k);return k};
 const wireKey=id=>'wire:'+id;
 const terminalKey=(id,pin)=>'terminal:'+id+':'+pin;
 const key=a=>a.part ? terminalKey(a.part,a.pin) : a.j?'junction:'+a.j:null;
 for(const w of doc.wires){
   const id=root(wireKey(w.id));
   for(const a of [w.a,w.b,...(w.via||[])]){
     const k=key(a);
     if(k)parents.set(root(k),root(id));
   }
 }
 for(const part of doc.parts){
   for(const group of conductiveGroups(part,relayStates)){
     const first=terminalKey(part.id,group[0]);
     for(const pin of group.slice(1))parents.set(root(terminalKey(part.id,pin)),root(first));
   }
 }
 const representatives=new Map();
 return new Map(doc.wires.map(w=>{
   const group=root(wireKey(w.id));
   if(!representatives.has(group))representatives.set(group,w.id);
   return [w.id,representatives.get(group)];
 }));
}
export function windingConnection(doc,motorId,relayStates){
 const roots=nets(doc,relayStates),pinNets=new Map();
 for(const wire of doc.wires)for(const end of [wire.a,wire.b]){
   if(end.part===motorId)pinNets.set(end.pin,roots.get(wire.id));
 }
 const [u1,v1,w1,u2,v2,w2]=Array.from({length:6},(_,index)=>pinNets.get(index)??Symbol());
 const inputs=[u1,v1,w1];
 if(new Set(inputs).size!==3)return 'invalid';
 if(u2===v2&&v2===w2)return inputs.includes(u2)?'invalid':'star';
 if(u2===w1&&v2===u1&&w2===v1)return 'delta';
 if(sourceParts[doc.parts.find(part=>part.id===motorId)?.type]?.modelId==='sps-weg-motor'&&
    u2===v1&&v2===w1&&w2===u1)return 'delta';
 return new Set([...inputs,u2,v2,w2]).size===6?'open':'invalid';
}
export function demo(){
 return {parts:[
  {id:'v',type:'V',x:-380,y:20,r:90,designator:'V1',value:'5V'},
  {id:'r',type:'R',x:-20,y:-140,designator:'R1',value:'10kΩ'},
  {id:'c',type:'C',x:340,y:20,r:90,designator:'C1',value:'100nF'},
  {id:'g',type:'G',x:-20,y:240,designator:'G1',value:''}
 ],wires:[
  {id:'w1',a:{part:'v',pin:0},b:{part:'r',pin:0},bend:true},
  {id:'w2',a:{part:'r',pin:1},b:{part:'c',pin:0}},
  {id:'w3',a:{part:'v',pin:1},b:{part:'c',pin:1},via:[{x:-380,y:180},{x:-20,y:180,j:'ground-junction'},{x:340,y:180}]},
  {id:'w4',a:{part:'g',pin:0},b:{x:-20,y:180,j:'ground-junction'}}
 ]};
}

export function importCircuit(input){
 if(Array.isArray(input?.parts))return normalizeCircuit(input);
 if(!Array.isArray(input?.components)||!Array.isArray(input.wires))throw Error('Invalid circuit');
 const terminalIndices=new Map();
 const imported=input.components.map(component=>{
   const modeledSiemensBreaker=component.definitionId==='iec.industrial-miniature-breaker.01';
   const definitionId=modeledSiemensBreaker?'siemens.5sy6332-7':component.definitionId;
   const type='electrocad:'+definitionId;
   if(!Object.hasOwn(parts,type))throw Error('Unsupported ElectroCAD component: '+component.definitionId);
   const custom=type===customSymbolType;
   const terminals=custom?(component.customTerminals??[{id:'t1',label:'T1'},{id:'t2',label:'T2'}]):sourceParts[type]?.terminals??[];
   terminalIndices.set(component.id,new Map(terminals.map(({id},index)=>[id,index])));
   const part={id:component.id,type,x:component.x,y:component.y,r:component.rotation,fx:component.mirrored?-1:1,
     designator:component.reference,value:component.displayName??parts[type][1],properties:component.properties??{}};
   if(modeledSiemensBreaker){
     const closed=String(part.properties.closed)==='true';
     part.properties={...part.properties,knifePosition:closed?'closed':'open'};
   }
   if(custom){
     part.customSymbolGraphics=component.customSymbolGraphics;
     part.customTerminals=terminals.map(({id,label,position},index)=>({
       id,label:component.terminalLabels?.[id]??label,
       ...(component.customTerminalOffsets?.[id]??position??{x:index%2?60:-60,y:Math.floor(index/2)*20})
     }));
   }
   return part;
 });
 if(input.annotations!==undefined){
   if(!Array.isArray(input.annotations))throw Error('Invalid ElectroCAD annotations');
   for(const annotation of input.annotations){
     if(typeof annotation?.id!=='string'||typeof annotation.text!=='string')throw Error('Invalid ElectroCAD annotation');
     imported.push({id:'electrocad-annotation:'+annotation.id,type:autosizeTextType,x:annotation.x,y:annotation.y,
       r:annotation.rotation,designator:'',value:'',properties:{Caption:annotation.text,
         ...(/^#[\da-f]{6}$/i.test(annotation.color??'')?{'Text color':annotation.color}:{})}});
   }
 }
 const anchor=({componentId,terminalId})=>{
   const pin=terminalIndices.get(componentId)?.get(terminalId);
   if(pin===undefined)throw Error('Unsupported ElectroCAD terminal: '+terminalId);
   return {part:componentId,pin};
 };
 const doc=normalizeCircuit({parts:imported,wires:[],...(input.graphics===undefined?{}:{graphics:input.graphics})});
 const originals=new Map(input.wires.map(wire=>[wire.id,wire]));
 if(originals.size!==input.wires.length)throw Error('Duplicate ElectroCAD wire ID');
 const importedWires=new Map(),visiting=new Set();
 function importWire(wire){
   if(importedWires.has(wire.id))return importedWires.get(wire.id);
   if(visiting.has(wire.id))throw Error('Cyclic ElectroCAD wire branch');
   visiting.add(wire.id);
   let start;
   if(wire.branchOfWireId){
     const original=originals.get(wire.branchOfWireId);
     if(!original)throw Error('Missing ElectroCAD branch parent');
     const parent=importWire(original),points=geometry(doc,parent);
     const segments=points.slice(1).map((end,index)=>{
       const from=points[index],length=Math.abs(end.x-from.x)+Math.abs(end.y-from.y);
       return {from,end,length,index};
     }).filter(segment=>segment.length);
     const fraction=wire.branchPosition;
     if(!Number.isFinite(fraction)||fraction<=0||fraction>=1||!segments.length||
        !['from','to'].includes(wire.branchSource))throw Error('Invalid ElectroCAD branch position');
     const length=segments.reduce((sum,segment)=>sum+segment.length,0);
     let distance=length*(wire.branchSource==='to'?1-fraction:fraction);
     const segment=segments.find(segment=>{
       if(distance<=segment.length)return true;
       distance-=segment.length;
       return false;
     })??segments.at(-1);
     const ratio=Math.min(1,distance/segment.length);
     const point=snapped({x:segment.from.x+(segment.end.x-segment.from.x)*ratio,y:segment.from.y+(segment.end.y-segment.from.y)*ratio});
     const earlier=[parent.a,...parent.via,parent.b].find(p=>p.j&&p.x===point.x&&p.y===point.y);
     start=earlier??{...point,j:'electrocad-branch:'+wire.id};
     if(!earlier){
       const routePoints=points.slice(1,-1);
       routePoints.splice(segment.index,0,start);
       parent.via=routePoints;
     }
   }else start=anchor(wire.from);
   const b=anchor(wire.to);
   // ElectroCAD stores branch bends from the destination terminal toward the tap.
   const bends=wire.points??[];
   const via=wire.branchOfWireId?[...bends].reverse():[...bends];
   if(!wire.branchOfWireId&&!via.length){
     const from=endpoint(doc,start),to=endpoint(doc,b),middle=snap((from.x+to.x)/2);
     if(from.x!==to.x&&from.y!==to.y)via.push({x:middle,y:from.y},{x:middle,y:to.y});
   }
   const result={id:wire.id,a:start,b,via};
   visiting.delete(wire.id);
   importedWires.set(wire.id,result);
   return result;
 }
 doc.wires=input.wires.map(importWire);
 return normalizeCircuit(doc);
}

function checkedGraphics(graphics){
 if(!Array.isArray(graphics))throw Error('Invalid drawing graphics');
 for(const graphic of graphics){
   if(!['line','rectangle','ellipse','polyline','polygon'].includes(graphic?.kind)||![graphic.x1,graphic.y1,graphic.x2,graphic.y2].every(Number.isFinite))throw Error('Invalid drawing graphic');
   if(graphic.points!==undefined&&(!Array.isArray(graphic.points)||graphic.points.some(point=>!Number.isFinite(point?.x)||!Number.isFinite(point?.y))))throw Error('Invalid drawing vertices');
 }
}

export function normalizeCircuit(input){
 if(!Array.isArray(input?.parts)||!Array.isArray(input?.wires))throw Error('Invalid circuit');
 if(input.graphics!==undefined)checkedGraphics(input.graphics);
 const layerIds=new Set();
 if(input.layers!==undefined&&(!Array.isArray(input.layers)||input.layers.length>60||input.layers.some(layer=>{
   if(typeof layer?.id!=='string'||!layer.id||layerIds.has(layer.id)||typeof layer.name!=='string'||!layer.name.trim()||layer.name.length>80)return true;
   layerIds.add(layer.id);return false;
 })))throw Error('Invalid circuit layers');
 function checkedLayer(item){
   if(!layerIds.has(item.layerId))delete item.layerId;
   return item;
 }
 const ids=new Set(),components=new Map(),junctions=new Map();
 function checkedId(item){
   if(typeof item?.id!=='string'||!item.id||ids.has(item.id))throw Error('Invalid or duplicate circuit ID');
   ids.add(item.id);
 }
 function checkedPoint(point){
   if(!Number.isFinite(point?.x)||!Number.isFinite(point?.y))throw Error('Invalid circuit coordinates');
   return snapped(point);
 }
 const normalizedParts=input.parts.map(part=>{
   checkedId(part);
   if(!Object.hasOwn(parts,part.type))throw Error('Unknown component');
   const rotation=Number.isFinite(part.r)?Math.round(part.r/90)*90:0;
   const normalized=checkedLayer({...part,...checkedPoint(part),r:((rotation%360)+360)%360,fx:part.fx<0?-1:1,fy:part.fy<0?-1:1});
   const definition=sourceParts[part.type];
   if(definition?.source==='AdigunElectroCAD'&&definition.fields?.knifePosition&&!definition.fields.closed&&Object.hasOwn(part.properties??{},'closed')){
     const {closed,...properties}=part.properties;
     if(properties.knifePosition==null&&['true','false'].includes(String(closed)))
       properties.knifePosition=String(closed)==='true'?'closed':'open';
     normalized.properties=properties;
   }
   if(part.type===customSymbolType){
     if(!Array.isArray(part.customSymbolGraphics)||!part.customSymbolGraphics.length||!Array.isArray(part.customTerminals))throw Error('Missing custom symbol geometry or terminals');
     const terminalIds=new Set(),terminalPositions=new Set();
     normalized.customTerminals=part.customTerminals.map(terminal=>{
       const point=checkedPoint(terminal),position=point.x+','+point.y;
       if(typeof terminal.id!=='string'||!terminal.id||terminalIds.has(terminal.id)||terminalPositions.has(position))throw Error('Invalid custom symbol terminal');
       terminalIds.add(terminal.id);terminalPositions.add(position);
       return {id:terminal.id,label:String(terminal.label??terminal.id),...point};
     });
     checkedGraphics(part.customSymbolGraphics);
   }
   components.set(part.id,normalized);
   return normalized;
 });
 function anchor(value,allowPin){
   if(value?.part!==undefined){
     const component=components.get(value.part);
     const count=component&&pinOffsets(component).length;
     if(!allowPin||!count||!Number.isInteger(value.pin)||value.pin<0||value.pin>=count)throw Error('Invalid wire terminal');
     return {part:value.part,pin:value.pin};
   }
   const point=checkedPoint(value);
   if(typeof value.j!=='string'||!value.j)return point;
   if(!junctions.has(value.j))junctions.set(value.j,{...point,j:value.j});
   return junctions.get(value.j);
 }
 const wires=input.wires.map(wire=>{
   checkedId(wire);
   if(wire.via!==undefined&&!Array.isArray(wire.via))throw Error('Invalid wire waypoints');
   if(wire.continuations!==undefined&&(!Array.isArray(wire.continuations)||wire.continuations.length>2||
     new Set(wire.continuations.map(item=>item?.side)).size!==wire.continuations.length||
     wire.continuations.some(item=>!item||typeof item.id!=='string'||!item.id.trim()||
       typeof item.name!=='string'||!item.name.trim()||item.name.length>160||!['a','b'].includes(item.side)||
       !['left','right'].includes(item.direction)||
       (item.targetRef!==undefined&&(typeof item.targetRef!=='string'||item.targetRef.length>80)))))
     throw Error('Invalid cross-sheet wire connection');
   return checkedLayer({...wire,a:anchor(wire.a,true),b:anchor(wire.b,true),via:(wire.via||[]).map(point=>anchor(point,false))});
 });
 return {...input,parts:normalizedParts,wires};
}
