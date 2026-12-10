import InfoDisclosure from './InfoDisclosure';

export default function ScanInfo() {
  return <InfoDisclosure label="Scan info" className="scan-info">
    <p>Select a character below to build manually, or scan an official Discord build card to import their build.</p>
    <p>Choose a character to open their build workspace.</p>
    <p>Already have a build card? Upload it to get started.</p>
    <p>Use a complete official landscape Discord build card: PNG, JPEG or WebP, at least 800 pixels wide. Recognition runs on this device.</p>
    <p>Some fields can remain unknown. Review imported values and use Undo if needed. Rover forms and weapon rank may need confirmation; rarity stars are not rank.</p>
  </InfoDisclosure>;
}
