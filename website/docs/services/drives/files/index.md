--- 
title: files
hide_title: false
hide_table_of_contents: false
keywords:
  - files
  - drives
  - vercel
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the files resource in the vercel drives service using SQL"
custom_edit_url: null
image: /img/stackql-vercel-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>files</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="files" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="vercel.drives.files" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="get">

The metadata of the path.

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="link_target" /></td>
    <td><code>string</code></td>
    <td>Target of a symlink, as stored. (wire: linkTarget)</td>
</tr>
<tr>
    <td><CopyableCode code="mode" /></td>
    <td><code>number</code></td>
    <td>Permission bits. 420 is octal 644.</td>
</tr>
<tr>
    <td><CopyableCode code="mtime" /></td>
    <td><code>number</code></td>
    <td>Last modification, in milliseconds since the epoch.</td>
</tr>
<tr>
    <td><CopyableCode code="path" /></td>
    <td><code>string</code></td>
    <td>Absolute from the root of the drive. (example: /data/report.csv)</td>
</tr>
<tr>
    <td><CopyableCode code="size" /></td>
    <td><code>number</code></td>
    <td>Size in bytes.</td>
</tr>
<tr>
    <td><CopyableCode code="type" /></td>
    <td><code>string</code></td>
    <td>`other` is a device, socket or pipe. (dir, file, other, symlink)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="list">

A page of the directory listing.

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="link_target" /></td>
    <td><code>string</code></td>
    <td>Target of a symlink, as stored. (wire: linkTarget)</td>
</tr>
<tr>
    <td><CopyableCode code="mode" /></td>
    <td><code>number</code></td>
    <td>Permission bits. 420 is octal 644.</td>
</tr>
<tr>
    <td><CopyableCode code="mtime" /></td>
    <td><code>number</code></td>
    <td>Last modification, in milliseconds since the epoch.</td>
</tr>
<tr>
    <td><CopyableCode code="path" /></td>
    <td><code>string</code></td>
    <td>Absolute from the root of the drive. (example: /data/report.csv)</td>
</tr>
<tr>
    <td><CopyableCode code="size" /></td>
    <td><code>number</code></td>
    <td>Size in bytes.</td>
</tr>
<tr>
    <td><CopyableCode code="type" /></td>
    <td><code>string</code></td>
    <td>`other` is a device, socket or pipe. (dir, file, other, symlink)</td>
</tr>
</tbody>
</table>
</TabItem>
</Tabs>

## Methods

The following methods are available for this resource:

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Accessible by</th>
    <th>Required Params</th>
    <th>Optional Params</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><a href="#get"><CopyableCode code="get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-name"><code>name</code></a>, <a href="#parameter-path"><code>path</code></a></td>
    <td><a href="#parameter-project_id"><code>project_id</code></a>, <a href="#parameter-ref"><code>ref</code></a>, <a href="#parameter-team_id"><code>team_id</code></a>, <a href="#parameter-slug"><code>slug</code></a></td>
    <td>Describes a path on a drive at a ref. A symlink is described itself, not its target. At `head`, it can lag the drive by up to about a minute, and the `Drive-Revision` header gives the revision it read, to pass as `ifRevision`. A drive that was never flushed has no revision.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-name"><code>name</code></a></td>
    <td><a href="#parameter-project_id"><code>project_id</code></a>, <a href="#parameter-ref"><code>ref</code></a>, <a href="#parameter-path"><code>path</code></a>, <a href="#parameter-recursive"><code>recursive</code></a>, <a href="#parameter-limit"><code>limit</code></a>, <a href="#parameter-cursor"><code>cursor</code></a>, <a href="#parameter-team_id"><code>team_id</code></a>, <a href="#parameter-slug"><code>slug</code></a></td>
    <td>Lists a directory of a drive at a ref, a page at a time, in a stable order: a directory comes right before its contents. Symlinks are not followed. At `head`, it can lag the drive by up to about a minute, pages can come from different versions of the drive, and the `Drive-Revision` header gives the revision that the page read, to pass as `ifRevision`. A drive that was never flushed has no revision.</td>
</tr>
<tr>
    <td><a href="#read"><CopyableCode code="read" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-name"><code>name</code></a>, <a href="#parameter-path"><code>path</code></a></td>
    <td><a href="#parameter-projectId"><code>projectId</code></a>, <a href="#parameter-ref"><code>ref</code></a>, <a href="#parameter-teamId"><code>teamId</code></a>, <a href="#parameter-slug"><code>slug</code></a></td>
    <td>Reads a regular file of a drive at a ref. Symlinks that stay inside the drive are followed. Supports a single byte range with `Range`, and conditional requests with `If-None-Match` and `If-Range` at a snapshot. At `head`, it can lag the drive by up to about a minute, and the `Drive-Revision` header gives the revision it read, to pass as `ifRevision`. A drive that was never flushed has no revision.</td>
</tr>
<tr>
    <td><a href="#flush"><CopyableCode code="flush" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-name"><code>name</code></a></td>
    <td><a href="#parameter-projectId"><code>projectId</code></a>, <a href="#parameter-teamId"><code>teamId</code></a>, <a href="#parameter-slug"><code>slug</code></a></td>
    <td>Saves the pending writes of a drive and returns its revision. A drive with no pending writes keeps its revision. A new drive usually already has a revision, for its empty file system; the revision is `null` until it has one. It fails with `drive_busy` while another write to the drive runs.</td>
</tr>
<tr>
    <td><a href="#write"><CopyableCode code="write" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-name"><code>name</code></a>, <a href="#parameter-path"><code>path</code></a>, <a href="#parameter-value"><code>value</code></a></td>
    <td><a href="#parameter-projectId"><code>projectId</code></a>, <a href="#parameter-mode"><code>mode</code></a>, <a href="#parameter-ifRevision"><code>ifRevision</code></a>, <a href="#parameter-teamId"><code>teamId</code></a>, <a href="#parameter-slug"><code>slug</code></a></td>
    <td>Writes a file on the head of a drive with the request body as its content, up to 3.5 MiB. It replaces a file or symlink at the path and creates missing parents. The write stays pending until the drive is flushed. A `revision_conflict` error has `pending`, true when the drive has writes that are not flushed and false when it is at another revision.</td>
</tr>
<tr>
    <td><a href="#import_archive"><CopyableCode code="import_archive" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-name"><code>name</code></a></td>
    <td><a href="#parameter-projectId"><code>projectId</code></a>, <a href="#parameter-path"><code>path</code></a>, <a href="#parameter-ifRevision"><code>ifRevision</code></a>, <a href="#parameter-teamId"><code>teamId</code></a>, <a href="#parameter-slug"><code>slug</code></a></td>
    <td>Unpacks a tar archive, the request body, into a directory on the head of a drive, then flushes the drive and returns its revision, null when the drive has none. The directory is `path`, or the root of the drive, and is created when it is missing. The archive merges into what is there: it replaces files and symlinks, never directories. It takes directories, regular files, symlinks and hard links to files earlier in the archive, up to 1,000,000 entries and 64 GiB of file data. The drive saves the import as it goes, so other readers of the drive can see part of it before it ends. A failed import can leave part of the archive in the drive: `entriesApplied`, when set, counts the entries that landed. A long import can also be interrupted. Import the archive again in either case. The import fails with `request_timeout` when the body sends nothing for 30 seconds, or after 60 minutes. A 429 `rate_limit_exceeded` means that nothing changed. A 503 `throttled` means that the drive got too busy after the directory was created and before the archive was sent, so `entriesApplied` is 0. A `revision_conflict` error has `pending`, true when the drive has writes that are not flushed and false when it is at another revision.</td>
</tr>
<tr>
    <td><a href="#remove"><CopyableCode code="remove" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-name"><code>name</code></a>, <a href="#parameter-path"><code>path</code></a></td>
    <td><a href="#parameter-projectId"><code>projectId</code></a>, <a href="#parameter-teamId"><code>teamId</code></a>, <a href="#parameter-slug"><code>slug</code></a></td>
    <td>Removes a file, symlink or directory from the head of a drive, never what a symlink points to. A directory that is not empty needs `recursive`. The removal stays pending until the drive is flushed.</td>
</tr>
<tr>
    <td><a href="#move"><CopyableCode code="move" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-name"><code>name</code></a>, <a href="#parameter-from"><code>from</code></a>, <a href="#parameter-to"><code>to</code></a></td>
    <td><a href="#parameter-projectId"><code>projectId</code></a>, <a href="#parameter-teamId"><code>teamId</code></a>, <a href="#parameter-slug"><code>slug</code></a></td>
    <td>Renames a path on the head of a drive as rename(2) does, and creates the missing parents of `to`. A symlink is renamed itself. The rename stays pending until the drive is flushed.</td>
</tr>
<tr>
    <td><a href="#batch"><CopyableCode code="batch" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-name"><code>name</code></a>, <a href="#parameter-ops"><code>ops</code></a></td>
    <td><a href="#parameter-projectId"><code>projectId</code></a>, <a href="#parameter-teamId"><code>teamId</code></a>, <a href="#parameter-slug"><code>slug</code></a></td>
    <td>Runs writes, removals, renames and directory creations on a drive in order. With `flush`, it flushes the drive after the last op and returns its revision. A batch is not atomic: it stops at the first op that fails, and the ops before it stay pending without the batch flushing them. A drive can also flush on its own, which can save part of a batch. In the error, `opIndex` is the index of the op that failed. `appliedOps`, when set, is the number of ops known to have been applied. `revision` is set when the flush finished before the error. A 429 `rate_limit_exceeded` means that no op ran; a 503 `throttled` means that the drive got too busy after an op ran, so check `appliedOps` before you send the rest again.</td>
</tr>
<tr>
    <td><a href="#export_archive"><CopyableCode code="export_archive" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-name"><code>name</code></a></td>
    <td><a href="#parameter-projectId"><code>projectId</code></a>, <a href="#parameter-path"><code>path</code></a>, <a href="#parameter-since"><code>since</code></a>, <a href="#parameter-expiration"><code>expiration</code></a>, <a href="#parameter-format"><code>format</code></a>, <a href="#parameter-teamId"><code>teamId</code></a>, <a href="#parameter-slug"><code>slug</code></a></td>
    <td>Exports a path of a drive, or the whole drive, as a tar archive taken from a new snapshot of the drive, named by the `Drive-Snapshot` header. With `since`, the archive has only the changes since an earlier export. Flush the drive first to include pending writes. Only the 10 newest export snapshots of a drive are kept, plus the one of `since`.</td>
</tr>
</tbody>
</table>

## Parameters

Parameters can be passed in the `WHERE` clause of a query. Check the [Methods](#methods) section to see which parameters are required or optional for each operation.

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr id="parameter-name">
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>The drive name.</td>
</tr>
<tr id="parameter-path">
    <td><CopyableCode code="path" /></td>
    <td><code>string</code></td>
    <td>Absolute path of the file from the root of the drive.</td>
</tr>
<tr id="parameter-cursor">
    <td><CopyableCode code="cursor" /></td>
    <td><code>string</code></td>
    <td>Opaque pagination cursor from a previous response.</td>
</tr>
<tr id="parameter-expiration">
    <td><CopyableCode code="expiration" /></td>
    <td><code>integer</code></td>
    <td>The number of milliseconds after which the export snapshot will expire and be deleted. Use 0 for no expiration. Defaults to 30 days. A later export that uses the snapshot as `since` restarts its expiration. The newest export snapshot of a drive is never deleted for expiring, and only the 10 newest are kept either way.</td>
</tr>
<tr id="parameter-format">
    <td><CopyableCode code="format" /></td>
    <td><code>string</code></td>
    <td>The archive format. Only `tar`, the default, is supported.</td>
</tr>
<tr id="parameter-ifRevision">
    <td><CopyableCode code="ifRevision" /></td>
    <td><code>string</code></td>
    <td>Imports only if the drive is at this revision and has no writes that are not flushed.</td>
</tr>
<tr id="parameter-limit">
    <td><CopyableCode code="limit" /></td>
    <td><code>integer</code></td>
    <td>Maximum number of entries to return.</td>
</tr>
<tr id="parameter-mode">
    <td><CopyableCode code="mode" /></td>
    <td><code>string</code></td>
    <td>Permission bits in octal, such as `644` or `0755`. A new file gets `644` without it, and a replaced file keeps its own.</td>
</tr>
<tr id="parameter-path">
    <td><CopyableCode code="path" /></td>
    <td><code>string</code></td>
    <td>Absolute path of the file or directory to export. Names in the archive are relative to it. Defaults to the root of the drive.</td>
</tr>
<tr id="parameter-projectId">
    <td><CopyableCode code="projectId" /></td>
    <td><code>string</code></td>
    <td>The project ID or name of the drive. Required unless using a Vercel OIDC token scoped to a project.</td>
</tr>
<tr id="parameter-project_id">
    <td><CopyableCode code="project_id" /></td>
    <td><code>string</code></td>
    <td>The project ID or name of the drive. Required unless using a Vercel OIDC token scoped to a project. (wire: projectId)</td>
</tr>
<tr id="parameter-recursive">
    <td><CopyableCode code="recursive" /></td>
    <td><code>boolean</code></td>
    <td>Whether to list the contents of subdirectories too.</td>
</tr>
<tr id="parameter-ref">
    <td><CopyableCode code="ref" /></td>
    <td><code>string</code></td>
    <td>`head`, the default, or a drive snapshot ID.</td>
</tr>
<tr id="parameter-since">
    <td><CopyableCode code="since" /></td>
    <td><code>string</code></td>
    <td>The `Drive-Snapshot` of an earlier export of the drive. The archive then has only the changes since that export, and an empty `.wh.&lt;name&gt;` entry for each removed entry.</td>
</tr>
<tr id="parameter-slug">
    <td><CopyableCode code="slug" /></td>
    <td><code>string</code></td>
    <td>The Team slug to perform the request on behalf of.</td>
</tr>
<tr id="parameter-teamId">
    <td><CopyableCode code="teamId" /></td>
    <td><code>string</code></td>
    <td>The Team identifier to perform the request on behalf of.</td>
</tr>
<tr id="parameter-team_id">
    <td><CopyableCode code="team_id" /></td>
    <td><code>string</code></td>
    <td>The Team identifier to perform the request on behalf of. (wire: teamId)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="get">

Describes a path on a drive at a ref. A symlink is described itself, not its target. At `head`, it can lag the drive by up to about a minute, and the `Drive-Revision` header gives the revision it read, to pass as `ifRevision`. A drive that was never flushed has no revision.

```sql
SELECT
link_target,
mode,
mtime,
path,
size,
type
FROM vercel.drives.files
WHERE name = '{{ name }}' -- required
AND path = '{{ path }}' -- required
AND project_id = '{{ project_id }}'
AND ref = '{{ ref }}'
AND team_id = '{{ team_id }}'
AND slug = '{{ slug }}'
;
```
</TabItem>
<TabItem value="list">

Lists a directory of a drive at a ref, a page at a time, in a stable order: a directory comes right before its contents. Symlinks are not followed. At `head`, it can lag the drive by up to about a minute, pages can come from different versions of the drive, and the `Drive-Revision` header gives the revision that the page read, to pass as `ifRevision`. A drive that was never flushed has no revision.

```sql
SELECT
link_target,
mode,
mtime,
path,
size,
type
FROM vercel.drives.files
WHERE name = '{{ name }}' -- required
AND project_id = '{{ project_id }}'
AND ref = '{{ ref }}'
AND path = '{{ path }}'
AND recursive = '{{ recursive }}'
AND limit = '{{ limit }}'
AND cursor = '{{ cursor }}'
AND team_id = '{{ team_id }}'
AND slug = '{{ slug }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="read"
    values={[
        { label: 'read', value: 'read' },
        { label: 'flush', value: 'flush' },
        { label: 'write', value: 'write' },
        { label: 'import_archive', value: 'import_archive' },
        { label: 'remove', value: 'remove' },
        { label: 'move', value: 'move' },
        { label: 'batch', value: 'batch' },
        { label: 'export_archive', value: 'export_archive' }
    ]}
>
<TabItem value="read">

Reads a regular file of a drive at a ref. Symlinks that stay inside the drive are followed. Supports a single byte range with `Range`, and conditional requests with `If-None-Match` and `If-Range` at a snapshot. At `head`, it can lag the drive by up to about a minute, and the `Drive-Revision` header gives the revision it read, to pass as `ifRevision`. A drive that was never flushed has no revision.

```sql
EXEC vercel.drives.files.read 
@name='{{ name }}' --required, 
@path='{{ path }}' --required, 
@projectId='{{ projectId }}', 
@ref='{{ ref }}', 
@teamId='{{ teamId }}', 
@slug='{{ slug }}'
;
```
</TabItem>
<TabItem value="flush">

Saves the pending writes of a drive and returns its revision. A drive with no pending writes keeps its revision. A new drive usually already has a revision, for its empty file system; the revision is `null` until it has one. It fails with `drive_busy` while another write to the drive runs.

```sql
EXEC vercel.drives.files.flush 
@name='{{ name }}' --required, 
@projectId='{{ projectId }}', 
@teamId='{{ teamId }}', 
@slug='{{ slug }}'
;
```
</TabItem>
<TabItem value="write">

Writes a file on the head of a drive with the request body as its content, up to 3.5 MiB. It replaces a file or symlink at the path and creates missing parents. The write stays pending until the drive is flushed. A `revision_conflict` error has `pending`, true when the drive has writes that are not flushed and false when it is at another revision.

```sql
EXEC vercel.drives.files.write 
@name='{{ name }}' --required, 
@path='{{ path }}' --required, 
@projectId='{{ projectId }}', 
@mode='{{ mode }}', 
@ifRevision='{{ ifRevision }}', 
@teamId='{{ teamId }}', 
@slug='{{ slug }}' 
@@json=
'{
"value": "{{ value }}"
}'
;
```
</TabItem>
<TabItem value="import_archive">

Unpacks a tar archive, the request body, into a directory on the head of a drive, then flushes the drive and returns its revision, null when the drive has none. The directory is `path`, or the root of the drive, and is created when it is missing. The archive merges into what is there: it replaces files and symlinks, never directories. It takes directories, regular files, symlinks and hard links to files earlier in the archive, up to 1,000,000 entries and 64 GiB of file data. The drive saves the import as it goes, so other readers of the drive can see part of it before it ends. A failed import can leave part of the archive in the drive: `entriesApplied`, when set, counts the entries that landed. A long import can also be interrupted. Import the archive again in either case. The import fails with `request_timeout` when the body sends nothing for 30 seconds, or after 60 minutes. A 429 `rate_limit_exceeded` means that nothing changed. A 503 `throttled` means that the drive got too busy after the directory was created and before the archive was sent, so `entriesApplied` is 0. A `revision_conflict` error has `pending`, true when the drive has writes that are not flushed and false when it is at another revision.

```sql
EXEC vercel.drives.files.import_archive 
@name='{{ name }}' --required, 
@projectId='{{ projectId }}', 
@path='{{ path }}', 
@ifRevision='{{ ifRevision }}', 
@teamId='{{ teamId }}', 
@slug='{{ slug }}'
;
```
</TabItem>
<TabItem value="remove">

Removes a file, symlink or directory from the head of a drive, never what a symlink points to. A directory that is not empty needs `recursive`. The removal stays pending until the drive is flushed.

```sql
EXEC vercel.drives.files.remove 
@name='{{ name }}' --required, 
@projectId='{{ projectId }}', 
@teamId='{{ teamId }}', 
@slug='{{ slug }}' 
@@json=
'{
"path": "{{ path }}", 
"recursive": {{ recursive }}, 
"ifRevision": "{{ ifRevision }}"
}'
;
```
</TabItem>
<TabItem value="move">

Renames a path on the head of a drive as rename(2) does, and creates the missing parents of `to`. A symlink is renamed itself. The rename stays pending until the drive is flushed.

```sql
EXEC vercel.drives.files.move 
@name='{{ name }}' --required, 
@projectId='{{ projectId }}', 
@teamId='{{ teamId }}', 
@slug='{{ slug }}' 
@@json=
'{
"from": "{{ from }}", 
"to": "{{ to }}", 
"ifRevision": "{{ ifRevision }}"
}'
;
```
</TabItem>
<TabItem value="batch">

Runs writes, removals, renames and directory creations on a drive in order. With `flush`, it flushes the drive after the last op and returns its revision. A batch is not atomic: it stops at the first op that fails, and the ops before it stay pending without the batch flushing them. A drive can also flush on its own, which can save part of a batch. In the error, `opIndex` is the index of the op that failed. `appliedOps`, when set, is the number of ops known to have been applied. `revision` is set when the flush finished before the error. A 429 `rate_limit_exceeded` means that no op ran; a 503 `throttled` means that the drive got too busy after an op ran, so check `appliedOps` before you send the rest again.

```sql
EXEC vercel.drives.files.batch 
@name='{{ name }}' --required, 
@projectId='{{ projectId }}', 
@teamId='{{ teamId }}', 
@slug='{{ slug }}' 
@@json=
'{
"ops": "{{ ops }}", 
"ifRevision": "{{ ifRevision }}", 
"flush": {{ flush }}
}'
;
```
</TabItem>
<TabItem value="export_archive">

Exports a path of a drive, or the whole drive, as a tar archive taken from a new snapshot of the drive, named by the `Drive-Snapshot` header. With `since`, the archive has only the changes since an earlier export. Flush the drive first to include pending writes. Only the 10 newest export snapshots of a drive are kept, plus the one of `since`.

```sql
EXEC vercel.drives.files.export_archive 
@name='{{ name }}' --required, 
@projectId='{{ projectId }}', 
@path='{{ path }}', 
@since='{{ since }}', 
@expiration='{{ expiration }}', 
@format='{{ format }}', 
@teamId='{{ teamId }}', 
@slug='{{ slug }}'
;
```
</TabItem>
</Tabs>
