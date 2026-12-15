import fs from 'node:fs';
import * as PELibrary from 'pe-library';
import * as ResEdit from 'resedit';

const [exePath, iconPath, version] = process.argv.slice(2);
if (!exePath || !iconPath || !version) {
  console.error('Usage: node desktop/patch-exe.mjs <exe> <ico> <version>');
  process.exit(1);
}

const executable = PELibrary.NtExecutable.from(fs.readFileSync(exePath));
const resources = PELibrary.NtExecutableResource.from(executable);
const iconFile = ResEdit.Data.IconFile.from(fs.readFileSync(iconPath));
const iconData = iconFile.icons.map((item) => item.data);

for (const group of ResEdit.Resource.IconGroupEntry.fromEntries(resources.entries)) {
  ResEdit.Resource.IconGroupEntry.replaceIconsForResource(
    resources.entries,
    group.id,
    group.lang ?? 1033,
    iconData
  );
}

const [major, minor, patch, build] = version.split('.').map(Number);
for (const info of ResEdit.Resource.VersionInfo.fromEntries(resources.entries)) {
  info.setFileVersion(major, minor, patch, build || 0, 1033);
  info.setProductVersion(major, minor, patch, build || 0, 1033);
  info.setStringValues(
    { lang: 1033, codepage: 1200 },
    {
      FileDescription: 'JAKSA: Penjaga Keadilan',
      ProductName: 'JAKSA Penjaga Keadilan',
      CompanyName: 'Irhas Abdul Rosyid',
      LegalCopyright: 'Copyright 2026 Irhas Abdul Rosyid',
      OriginalFilename: 'JAKSA-Penjaga-Keadilan.exe',
      InternalName: 'JAKSA-Penjaga-Keadilan'
    }
  );
  info.outputToResourceEntries(resources.entries);
}

resources.outputResource(executable);
fs.writeFileSync(exePath, Buffer.from(executable.generate()));
