--- 
title: metrics
hide_title: false
hide_table_of_contents: false
keywords:
  - metrics
  - observability
  - vercel
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the metrics resource in the vercel observability service using SQL"
custom_edit_url: null
image: /img/stackql-vercel-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>metrics</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="metrics" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="vercel.observability.metrics" /></td></tr>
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

A page of metric descriptors.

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
    <td><CopyableCode code="id" /></td>
    <td><code>string</code></td>
    <td>Metric identifier accepted by the `metric` field of a query.</td>
</tr>
<tr>
    <td><CopyableCode code="aggregations" /></td>
    <td><code>array</code></td>
    <td>Calculations supported by this metric.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>What the metric measures.</td>
</tr>
<tr>
    <td><CopyableCode code="dimensions" /></td>
    <td><code>array</code></td>
    <td>Fields available for grouping and filtering. For custom metrics, this list combines built-in dimensions with observed attribute keys. The `/attributes` endpoint lists only the keys.</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Whether Vercel provides the metric or the team reports it. (system, custom)</td>
</tr>
<tr>
    <td><CopyableCode code="unit" /></td>
    <td><code>string</code></td>
    <td>Unit of the underlying metric, before aggregation or normalization.</td>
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
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-team_id"><code>team_id</code></a></td>
    <td><a href="#parameter-project_id"><code>project_id</code></a>, <a href="#parameter-search"><code>search</code></a>, <a href="#parameter-active_since"><code>active_since</code></a>, <a href="#parameter-limit"><code>limit</code></a>, <a href="#parameter-cursor"><code>cursor</code></a>, <a href="#parameter-kind"><code>kind</code></a></td>
    <td>Returns the system metrics available to a team and the custom metrics recently observed for its projects.&lt;br /&gt;&lt;br /&gt;Each metric includes its identifier, description, unit, supported aggregations and dimensions for use with `POST /v1/observability/metrics`. Query access is checked separately.&lt;br /&gt;&lt;br /&gt;Results are paginated and searchable by metric ID. Project and activity filters apply only to custom metrics. A custom metric can have historical data but no activity in the default 24-hour window. An earlier `activeSince` includes older activity.</td>
</tr>
<tr>
    <td><a href="#query"><CopyableCode code="query" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-teamId"><code>teamId</code></a>, <a href="#parameter-metrics"><code>metrics</code></a>, <a href="#parameter-scope"><code>scope</code></a>, <a href="#parameter-timeRange"><code>timeRange</code></a></td>
    <td></td>
    <td>Calculates one or more system or custom metrics over a time range for a team or selected projects.&lt;br /&gt;&lt;br /&gt;Queries can filter events using KQL, group results by dimensions and combine metrics using arithmetic formulas. For example, a query can calculate the percentage of function invocations that returned a server error, grouped by route.&lt;br /&gt;&lt;br /&gt;The response includes a summary for the full time range. Setting `bucketSeconds` or `calendarBucket` also returns a time series. Groups can be ranked by their values over the full range.&lt;br /&gt;&lt;br /&gt;When all metrics are custom, `groupBy` and KQL filters accept `plan`, `attributes.plan` and `attributes/'plan'` for the same key. Built-in and reserved names take precedence: `deploymentId` is a built-in dimension, while `attributes/'deploymentId'` is a custom attribute.&lt;br /&gt;&lt;br /&gt;See `GET /v1/observability/metrics/schema` for available metrics, aggregations and dimensions.</td>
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
<tr id="parameter-teamId">
    <td><CopyableCode code="teamId" /></td>
    <td><code>string</code></td>
    <td>ID of the team for this request, not its slug.</td>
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
<tr id="parameter-kind">
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Type of metrics to list. The default `all` includes both system and recently observed custom metrics. `system` skips custom metric discovery.</td>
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
    <td>Case-insensitive substring of the metric ID, not its description.</td>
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

Returns the system metrics available to a team and the custom metrics recently observed for its projects.&lt;br /&gt;&lt;br /&gt;Each metric includes its identifier, description, unit, supported aggregations and dimensions for use with `POST /v1/observability/metrics`. Query access is checked separately.&lt;br /&gt;&lt;br /&gt;Results are paginated and searchable by metric ID. Project and activity filters apply only to custom metrics. A custom metric can have historical data but no activity in the default 24-hour window. An earlier `activeSince` includes older activity.

```sql
SELECT
id,
aggregations,
description,
dimensions,
kind,
unit
FROM vercel.observability.metrics
WHERE team_id = '{{ team_id }}' -- required
AND project_id = '{{ project_id }}'
AND search = '{{ search }}'
AND active_since = '{{ active_since }}'
AND limit = '{{ limit }}'
AND cursor = '{{ cursor }}'
AND kind = '{{ kind }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="query"
    values={[
        { label: 'query', value: 'query' }
    ]}
>
<TabItem value="query">

Calculates one or more system or custom metrics over a time range for a team or selected projects.&lt;br /&gt;&lt;br /&gt;Queries can filter events using KQL, group results by dimensions and combine metrics using arithmetic formulas. For example, a query can calculate the percentage of function invocations that returned a server error, grouped by route.&lt;br /&gt;&lt;br /&gt;The response includes a summary for the full time range. Setting `bucketSeconds` or `calendarBucket` also returns a time series. Groups can be ranked by their values over the full range.&lt;br /&gt;&lt;br /&gt;When all metrics are custom, `groupBy` and KQL filters accept `plan`, `attributes.plan` and `attributes/'plan'` for the same key. Built-in and reserved names take precedence: `deploymentId` is a built-in dimension, while `attributes/'deploymentId'` is a custom attribute.&lt;br /&gt;&lt;br /&gt;See `GET /v1/observability/metrics/schema` for available metrics, aggregations and dimensions.

```sql
EXEC vercel.observability.metrics.query 
@teamId='{{ teamId }}' --required 
@@json=
'{
"bucketSeconds": {{ bucketSeconds }}, 
"calendarBucket": "{{ calendarBucket }}", 
"groupBy": "{{ groupBy }}", 
"filter": "{{ filter }}", 
"metrics": "{{ metrics }}", 
"formulas": "{{ formulas }}", 
"outputs": "{{ outputs }}", 
"rowLimit": {{ rowLimit }}, 
"orderBy": "{{ orderBy }}", 
"rowLimitPerGroup": "{{ rowLimitPerGroup }}", 
"seriesSelection": "{{ seriesSelection }}", 
"scope": "{{ scope }}", 
"timeRange": "{{ timeRange }}", 
"cursor": "{{ cursor }}"
}'
;
```
</TabItem>
</Tabs>
