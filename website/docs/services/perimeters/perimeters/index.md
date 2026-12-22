--- 
title: perimeters
hide_title: false
hide_table_of_contents: false
keywords:
  - perimeters
  - perimeters
  - vercel
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the perimeters resource in the vercel perimeters service using SQL"
custom_edit_url: null
image: /img/stackql-vercel-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>perimeters</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="perimeters" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="vercel.perimeters.perimeters" /></td></tr>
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
    <td><CopyableCode code="metadata" /></td>
    <td><code>object</code></td>
    <td>Perimeter identity and version metadata.</td>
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
    <td><a href="#parameter-perimeter_id"><code>perimeter_id</code></a></td>
    <td><a href="#parameter-team_id"><code>team_id</code></a>, <a href="#parameter-slug"><code>slug</code></a></td>
    <td>Retrieves a perimeter owned by the authenticated team by ID or name. This endpoint is in private beta. See the &#91;Egress Firewall documentation&#93;(https:​//vercel.com/docs/vercel-firewall/egress-firewall) to learn more and request access.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td></td>
    <td><a href="#parameter-limit"><code>limit</code></a>, <a href="#parameter-next"><code>next</code></a>, <a href="#parameter-team_id"><code>team_id</code></a>, <a href="#parameter-slug"><code>slug</code></a></td>
    <td>Lists the perimeters owned by the authenticated team. This endpoint is in private beta. See the &#91;Egress Firewall documentation&#93;(https:​//vercel.com/docs/vercel-firewall/egress-firewall) to learn more and request access.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-metadata"><code>metadata</code></a>, <a href="#parameter-default_route"><code>default_route</code></a></td>
    <td><a href="#parameter-team_id"><code>team_id</code></a>, <a href="#parameter-slug"><code>slug</code></a></td>
    <td>Creates a perimeter for the authenticated team. This endpoint is in private beta. See the &#91;Egress Firewall documentation&#93;(https:​//vercel.com/docs/vercel-firewall/egress-firewall) to learn more and request access.</td>
</tr>
<tr>
    <td><a href="#replace"><CopyableCode code="replace" /></a></td>
    <td><CopyableCode code="replace" /></td>
    <td><a href="#parameter-perimeter_id"><code>perimeter_id</code></a>, <a href="#parameter-previous_version"><code>previous_version</code></a>, <a href="#parameter-default_route"><code>default_route</code></a>, <a href="#parameter-policy"><code>policy</code></a>, <a href="#parameter-authorized_workloads"><code>authorized_workloads</code></a></td>
    <td><a href="#parameter-team_id"><code>team_id</code></a>, <a href="#parameter-slug"><code>slug</code></a></td>
    <td>Replaces the whole configuration of a perimeter. The body must include `policy` and `authorizedWorkloads`. Send `policy: null` or an empty `authorizedWorkloads` to store none. This endpoint is in private beta. See the &#91;Egress Firewall documentation&#93;(https:​//vercel.com/docs/vercel-firewall/egress-firewall) to learn more and request access.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-perimeter_id"><code>perimeter_id</code></a>, <a href="#parameter-previous_version"><code>previous_version</code></a></td>
    <td><a href="#parameter-team_id"><code>team_id</code></a>, <a href="#parameter-slug"><code>slug</code></a></td>
    <td>Deletes a perimeter owned by the authenticated team. This endpoint is in private beta. See the &#91;Egress Firewall documentation&#93;(https:​//vercel.com/docs/vercel-firewall/egress-firewall) to learn more and request access.</td>
</tr>
<tr>
    <td><a href="#rollback"><CopyableCode code="rollback" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-perimeter_id"><code>perimeter_id</code></a>, <a href="#parameter-previousVersion"><code>previousVersion</code></a>, <a href="#parameter-sourceVersion"><code>sourceVersion</code></a></td>
    <td><a href="#parameter-teamId"><code>teamId</code></a>, <a href="#parameter-slug"><code>slug</code></a></td>
    <td>Commits a new version with the configuration of an earlier version. This endpoint is in private beta. See the &#91;Egress Firewall documentation&#93;(https:​//vercel.com/docs/vercel-firewall/egress-firewall) to learn more and request access.</td>
</tr>
<tr>
    <td><a href="#change_name"><CopyableCode code="change_name" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-perimeter_id"><code>perimeter_id</code></a>, <a href="#parameter-previousVersion"><code>previousVersion</code></a>, <a href="#parameter-name"><code>name</code></a></td>
    <td><a href="#parameter-teamId"><code>teamId</code></a>, <a href="#parameter-slug"><code>slug</code></a></td>
    <td>Commits a new version with a different name and the current configuration. The former name resolves to this perimeter until another perimeter claims it. This endpoint is in private beta. See the &#91;Egress Firewall documentation&#93;(https:​//vercel.com/docs/vercel-firewall/egress-firewall) to learn more and request access.</td>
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
<tr id="parameter-perimeter_id">
    <td><CopyableCode code="perimeter_id" /></td>
    <td><code>string</code></td>
    <td>The perimeter ID.</td>
</tr>
<tr id="parameter-previousVersion">
    <td><CopyableCode code="previousVersion" /></td>
    <td><code>integer</code></td>
    <td>The version that must still be current for this mutation.</td>
</tr>
<tr id="parameter-previous_version">
    <td><CopyableCode code="previous_version" /></td>
    <td><code>integer</code></td>
    <td>The version that must still be current for this mutation. (wire: previousVersion)</td>
</tr>
<tr id="parameter-limit">
    <td><CopyableCode code="limit" /></td>
    <td><code>integer</code></td>
    <td>Maximum number of perimeters to return.</td>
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

Retrieves a perimeter owned by the authenticated team by ID or name. This endpoint is in private beta. See the [Egress Firewall documentation](https://vercel.com/docs/vercel-firewall/egress-firewall) to learn more and request access.

```sql
SELECT
authorized_workloads,
default_route,
metadata,
policy,
routes
FROM vercel.perimeters.perimeters
WHERE perimeter_id = '{{ perimeter_id }}' -- required
AND team_id = '{{ team_id }}'
AND slug = '{{ slug }}'
;
```
</TabItem>
<TabItem value="list">

Lists the perimeters owned by the authenticated team. This endpoint is in private beta. See the [Egress Firewall documentation](https://vercel.com/docs/vercel-firewall/egress-firewall) to learn more and request access.

```sql
SELECT
metadata
FROM vercel.perimeters.perimeters
WHERE limit = '{{ limit }}'
AND next = '{{ next }}'
AND team_id = '{{ team_id }}'
AND slug = '{{ slug }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="create"
    values={[
        { label: 'create', value: 'create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="create">

Creates a perimeter for the authenticated team. This endpoint is in private beta. See the [Egress Firewall documentation](https://vercel.com/docs/vercel-firewall/egress-firewall) to learn more and request access.

```sql
INSERT INTO vercel.perimeters.perimeters (
metadata,
policy,
authorized_workloads,
default_route,
routes,
team_id,
slug
)
SELECT 
'{{ metadata }}' /* required */,
'{{ policy }}',
'{{ authorized_workloads }}',
'{{ default_route }}' /* required */,
'{{ routes }}',
'{{ team_id }}',
'{{ slug }}'
RETURNING
authorized_workloads,
default_route,
metadata,
policy,
routes
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: perimeters
  props:
    - name: metadata
      value:
        name: "{{ name }}"
    - name: policy
      value: "{{ policy }}"
      description: |
        (opaque JSON object)
    - name: authorized_workloads
      value:
        - ownerId: "{{ ownerId }}"
          projectId: "{{ projectId }}"
          allProjects: {{ allProjects }}
          workloadType: "{{ workloadType }}"
    - name: default_route
      value:
        directInternet: "{{ directInternet }}"
        secureCompute:
          networks:
            - networkId: "{{ networkId }}"
              region: "{{ region }}"
    - name: routes
      value:
        - match:
            domains:
              - "{{ domains }}"
            cidrs:
              - "{{ cidrs }}"
          useDefault: "{{ useDefault }}"
          route: "{{ route }}"
    - name: team_id
      value: "{{ team_id }}"
      description: The Team identifier to perform the request on behalf of.
      description: The Team identifier to perform the request on behalf of.
    - name: slug
      value: "{{ slug }}"
      description: The Team slug to perform the request on behalf of.
      description: The Team slug to perform the request on behalf of.
`}</CodeBlock>

</TabItem>
</Tabs>


## `REPLACE` examples

<Tabs
    defaultValue="replace"
    values={[
        { label: 'replace', value: 'replace' }
    ]}
>
<TabItem value="replace">

Replaces the whole configuration of a perimeter. The body must include `policy` and `authorizedWorkloads`. Send `policy: null` or an empty `authorizedWorkloads` to store none. This endpoint is in private beta. See the [Egress Firewall documentation](https://vercel.com/docs/vercel-firewall/egress-firewall) to learn more and request access.

```sql
REPLACE vercel.perimeters.perimeters
SET 
policy = '{{ policy }}',
authorized_workloads = '{{ authorized_workloads }}',
default_route = '{{ default_route }}',
routes = '{{ routes }}',
description = '{{ description }}'
WHERE 
perimeter_id = '{{ perimeter_id }}' --required
AND previous_version = '{{ previous_version }}' --required
AND default_route = '{{ default_route }}' --required
AND policy = '{{ policy }}' --required
AND authorized_workloads = '{{ authorized_workloads }}' --required
AND team_id = '{{ team_id}}'
AND slug = '{{ slug}}'
RETURNING
authorized_workloads,
default_route,
metadata,
policy,
routes;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="delete"
    values={[
        { label: 'delete', value: 'delete' }
    ]}
>
<TabItem value="delete">

Deletes a perimeter owned by the authenticated team. This endpoint is in private beta. See the [Egress Firewall documentation](https://vercel.com/docs/vercel-firewall/egress-firewall) to learn more and request access.

```sql
DELETE FROM vercel.perimeters.perimeters
WHERE perimeter_id = '{{ perimeter_id }}' --required
AND previous_version = '{{ previous_version }}' --required
AND team_id = '{{ team_id }}'
AND slug = '{{ slug }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="rollback"
    values={[
        { label: 'rollback', value: 'rollback' },
        { label: 'change_name', value: 'change_name' }
    ]}
>
<TabItem value="rollback">

Commits a new version with the configuration of an earlier version. This endpoint is in private beta. See the [Egress Firewall documentation](https://vercel.com/docs/vercel-firewall/egress-firewall) to learn more and request access.

```sql
EXEC vercel.perimeters.perimeters.rollback 
@perimeter_id='{{ perimeter_id }}' --required, 
@previousVersion='{{ previousVersion }}' --required, 
@teamId='{{ teamId }}', 
@slug='{{ slug }}' 
@@json=
'{
"sourceVersion": {{ sourceVersion }}, 
"description": "{{ description }}"
}'
;
```
</TabItem>
<TabItem value="change_name">

Commits a new version with a different name and the current configuration. The former name resolves to this perimeter until another perimeter claims it. This endpoint is in private beta. See the [Egress Firewall documentation](https://vercel.com/docs/vercel-firewall/egress-firewall) to learn more and request access.

```sql
EXEC vercel.perimeters.perimeters.change_name 
@perimeter_id='{{ perimeter_id }}' --required, 
@previousVersion='{{ previousVersion }}' --required, 
@teamId='{{ teamId }}', 
@slug='{{ slug }}' 
@@json=
'{
"name": "{{ name }}", 
"description": "{{ description }}"
}'
;
```
</TabItem>
</Tabs>
