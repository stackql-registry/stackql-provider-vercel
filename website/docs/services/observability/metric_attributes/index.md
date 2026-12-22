--- 
title: metric_attributes
hide_title: false
hide_table_of_contents: false
keywords:
  - metric_attributes
  - observability
  - vercel
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the metric_attributes resource in the vercel observability service using SQL"
custom_edit_url: null
image: /img/stackql-vercel-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>metric_attributes</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="metric_attributes" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="vercel.observability.metric_attributes" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="list"
    values={[
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="list">

A page of attribute keys.

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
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
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-team_id"><code>team_id</code></a>, <a href="#parameter-metric"><code>metric</code></a></td>
    <td><a href="#parameter-project_id"><code>project_id</code></a>, <a href="#parameter-search"><code>search</code></a>, <a href="#parameter-active_since"><code>active_since</code></a>, <a href="#parameter-limit"><code>limit</code></a>, <a href="#parameter-cursor"><code>cursor</code></a></td>
    <td>Returns the attribute keys recently observed for a custom metric. `GET /v1/observability/metrics/schema` already includes these keys in `dimensions` for grouping and filtering. This endpoint searches just the attribute keys.&lt;br /&gt;&lt;br /&gt;For example, a `checkout.latency` metric might have `region`, `plan` and `paymentMethod` attributes. Results are paginated and include keys, not values.</td>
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
<tr id="parameter-metric">
    <td><CopyableCode code="metric" /></td>
    <td><code>string</code></td>
    <td>Name of the custom metric. The `vercel.` prefix is reserved for system metrics.</td>
</tr>
<tr id="parameter-team_id">
    <td><CopyableCode code="team_id" /></td>
    <td><code>string</code></td>
    <td>ID of the team for this request, not its slug. (wire: teamId)</td>
</tr>
<tr id="parameter-active_since">
    <td><CopyableCode code="active_since" /></td>
    <td><code>string (date-time)</code></td>
    <td>Start of the discovery window for custom metrics and attributes, not a limit on historical queries. Defaults to 24 hours ago. Accepts an RFC 3339 timestamp in the past 90 days with up to millisecond precision. Includes overlapping hourly windows. (wire: activeSince)</td>
</tr>
<tr id="parameter-cursor">
    <td><CopyableCode code="cursor" /></td>
    <td><code>string</code></td>
    <td>Opaque `pagination.nextCursor` from the previous page. It preserves the discovery window and is valid only for the same query, except for `limit`.</td>
</tr>
<tr id="parameter-limit">
    <td><CopyableCode code="limit" /></td>
    <td><code>integer</code></td>
    <td>Maximum number of results per page.</td>
</tr>
<tr id="parameter-project_id">
    <td><CopyableCode code="project_id" /></td>
    <td><code>array</code></td>
    <td>Projects included in custom metric discovery. Repeat the parameter for up to 20 distinct projects (`projectId=prj_a&projectId=prj_b`). (wire: projectId)</td>
</tr>
<tr id="parameter-search">
    <td><CopyableCode code="search" /></td>
    <td><code>string</code></td>
    <td>Case-insensitive substring to match against attribute keys.</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="list"
    values={[
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="list">

Returns the attribute keys recently observed for a custom metric. `GET /v1/observability/metrics/schema` already includes these keys in `dimensions` for grouping and filtering. This endpoint searches just the attribute keys.&lt;br /&gt;&lt;br /&gt;For example, a `checkout.latency` metric might have `region`, `plan` and `paymentMethod` attributes. Results are paginated and include keys, not values.

```sql
SELECT
*
FROM vercel.observability.metric_attributes
WHERE team_id = '{{ team_id }}' -- required
AND metric = '{{ metric }}' -- required
AND project_id = '{{ project_id }}'
AND search = '{{ search }}'
AND active_since = '{{ active_since }}'
AND limit = '{{ limit }}'
AND cursor = '{{ cursor }}'
;
```
</TabItem>
</Tabs>
