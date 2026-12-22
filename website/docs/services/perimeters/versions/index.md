--- 
title: versions
hide_title: false
hide_table_of_contents: false
keywords:
  - versions
  - perimeters
  - vercel
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the versions resource in the vercel perimeters service using SQL"
custom_edit_url: null
image: /img/stackql-vercel-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>versions</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="versions" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="vercel.perimeters.versions" /></td></tr>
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

A Perimeter and its active configuration.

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
    <td><CopyableCode code="authorized_workloads" /></td>
    <td><code>array</code></td>
    <td> (wire: authorizedWorkloads)</td>
</tr>
<tr>
    <td><CopyableCode code="default_route" /></td>
    <td><code>object</code></td>
    <td> (wire: defaultRoute)</td>
</tr>
<tr>
    <td><CopyableCode code="metadata" /></td>
    <td><code>object</code></td>
    <td>Perimeter identity and version metadata.</td>
</tr>
<tr>
    <td><CopyableCode code="policy" /></td>
    <td><code>object</code></td>
    <td>Blocks all egress.</td>
</tr>
<tr>
    <td><CopyableCode code="routes" /></td>
    <td><code>array</code></td>
    <td>Traffic no rule matches uses `defaultRoute`. At most one rule is supported, and at most one of `defaultRoute` or a rule may target Secure Compute.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="list">

A committed perimeter version without its configuration.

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
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>The perimeter name at this version.</td>
</tr>
<tr>
    <td><CopyableCode code="created_at" /></td>
    <td><code>string</code></td>
    <td>RFC 3339 timestamp of the version. (wire: createdAt)</td>
</tr>
<tr>
    <td><CopyableCode code="created_by" /></td>
    <td><code>object</code></td>
    <td>Present when a user authored the version. (wire: createdBy)</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>A description of the change.</td>
</tr>
<tr>
    <td><CopyableCode code="operation" /></td>
    <td><code>string</code></td>
    <td> (create, put, rename, rollback)</td>
</tr>
<tr>
    <td><CopyableCode code="source_version" /></td>
    <td><code>number</code></td>
    <td>The version whose configuration a rollback restored. (wire: sourceVersion)</td>
</tr>
<tr>
    <td><CopyableCode code="version" /></td>
    <td><code>number</code></td>
    <td></td>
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
    <td><a href="#parameter-perimeter_id"><code>perimeter_id</code></a>, <a href="#parameter-number"><code>number</code></a></td>
    <td><a href="#parameter-team_id"><code>team_id</code></a>, <a href="#parameter-slug"><code>slug</code></a></td>
    <td>Retrieves the configuration of a perimeter at a committed version. This endpoint is in private beta. See the &#91;Egress Firewall documentation&#93;(https:​//vercel.com/docs/vercel-firewall/egress-firewall) to learn more and request access.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-perimeter_id"><code>perimeter_id</code></a></td>
    <td><a href="#parameter-limit"><code>limit</code></a>, <a href="#parameter-next"><code>next</code></a>, <a href="#parameter-team_id"><code>team_id</code></a>, <a href="#parameter-slug"><code>slug</code></a></td>
    <td>Lists the versions of a perimeter owned by the authenticated team, newest first. This endpoint is in private beta. See the &#91;Egress Firewall documentation&#93;(https:​//vercel.com/docs/vercel-firewall/egress-firewall) to learn more and request access.</td>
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
<tr id="parameter-number">
    <td><CopyableCode code="number" /></td>
    <td><code>integer</code></td>
    <td>The perimeter version.</td>
</tr>
<tr id="parameter-perimeter_id">
    <td><CopyableCode code="perimeter_id" /></td>
    <td><code>string</code></td>
    <td>The perimeter ID.</td>
</tr>
<tr id="parameter-limit">
    <td><CopyableCode code="limit" /></td>
    <td><code>integer</code></td>
    <td>Maximum number of versions to return.</td>
</tr>
<tr id="parameter-next">
    <td><CopyableCode code="next" /></td>
    <td><code>string</code></td>
    <td>Continuation cursor for the next page.</td>
</tr>
<tr id="parameter-slug">
    <td><CopyableCode code="slug" /></td>
    <td><code>string</code></td>
    <td>The Team slug to perform the request on behalf of.</td>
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

Retrieves the configuration of a perimeter at a committed version. This endpoint is in private beta. See the [Egress Firewall documentation](https://vercel.com/docs/vercel-firewall/egress-firewall) to learn more and request access.

```sql
SELECT
authorized_workloads,
default_route,
metadata,
policy,
routes
FROM vercel.perimeters.versions
WHERE perimeter_id = '{{ perimeter_id }}' -- required
AND number = '{{ number }}' -- required
AND team_id = '{{ team_id }}'
AND slug = '{{ slug }}'
;
```
</TabItem>
<TabItem value="list">

Lists the versions of a perimeter owned by the authenticated team, newest first. This endpoint is in private beta. See the [Egress Firewall documentation](https://vercel.com/docs/vercel-firewall/egress-firewall) to learn more and request access.

```sql
SELECT
name,
created_at,
created_by,
description,
operation,
source_version,
version
FROM vercel.perimeters.versions
WHERE perimeter_id = '{{ perimeter_id }}' -- required
AND limit = '{{ limit }}'
AND next = '{{ next }}'
AND team_id = '{{ team_id }}'
AND slug = '{{ slug }}'
;
```
</TabItem>
</Tabs>
