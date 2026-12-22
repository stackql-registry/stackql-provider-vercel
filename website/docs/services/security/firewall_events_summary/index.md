--- 
title: firewall_events_summary
hide_title: false
hide_table_of_contents: false
keywords:
  - firewall_events_summary
  - security
  - vercel
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the firewall_events_summary resource in the vercel security service using SQL"
custom_edit_url: null
image: /img/stackql-vercel-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>firewall_events_summary</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="firewall_events_summary" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="vercel.security.firewall_events_summary" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' }
    ]}
>
<TabItem value="get">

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
    <td><CopyableCode code="blocking_ips" /></td>
    <td><code>number</code></td>
    <td> (wire: blockingIps)</td>
</tr>
<tr>
    <td><CopyableCode code="by_action" /></td>
    <td><code>object</code></td>
    <td> (wire: byAction)</td>
</tr>
<tr>
    <td><CopyableCode code="by_action_type" /></td>
    <td><code>object</code></td>
    <td> (wire: byActionType)</td>
</tr>
<tr>
    <td><CopyableCode code="challenging_ips" /></td>
    <td><code>number</code></td>
    <td> (wire: challengingIps)</td>
</tr>
<tr>
    <td><CopyableCode code="other" /></td>
    <td><code>number</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="total" /></td>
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
    <td><a href="#parameter-project_id"><code>project_id</code></a></td>
    <td><a href="#parameter-start_timestamp"><code>start_timestamp</code></a>, <a href="#parameter-end_timestamp"><code>end_timestamp</code></a>, <a href="#parameter-hosts"><code>hosts</code></a>, <a href="#parameter-ip"><code>ip</code></a>, <a href="#parameter-is_active"><code>is_active</code></a>, <a href="#parameter-action"><code>action</code></a>, <a href="#parameter-action_type"><code>action_type</code></a>, <a href="#parameter-rule_kind"><code>rule_kind</code></a>, <a href="#parameter-rule_id"><code>rule_id</code></a>, <a href="#parameter-team_id"><code>team_id</code></a>, <a href="#parameter-slug"><code>slug</code></a></td>
    <td>Aggregate counts over the firewall actions matched by the same filters as `GET /v1/security/firewall/events`, without fetching any rows. Counts are of policies (mitigations), including ones that matched no requests.</td>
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
<tr id="parameter-project_id">
    <td><CopyableCode code="project_id" /></td>
    <td><code>string</code></td>
    <td> (wire: projectId)</td>
</tr>
<tr id="parameter-action">
    <td><CopyableCode code="action" /></td>
    <td><code>array</code></td>
    <td></td>
</tr>
<tr id="parameter-action_type">
    <td><CopyableCode code="action_type" /></td>
    <td><code>array</code></td>
    <td> (wire: actionType)</td>
</tr>
<tr id="parameter-end_timestamp">
    <td><CopyableCode code="end_timestamp" /></td>
    <td><code>integer</code></td>
    <td> (wire: endTimestamp)</td>
</tr>
<tr id="parameter-hosts">
    <td><CopyableCode code="hosts" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-ip">
    <td><CopyableCode code="ip" /></td>
    <td><code>array</code></td>
    <td></td>
</tr>
<tr id="parameter-is_active">
    <td><CopyableCode code="is_active" /></td>
    <td><code>boolean</code></td>
    <td> (wire: isActive)</td>
</tr>
<tr id="parameter-rule_id">
    <td><CopyableCode code="rule_id" /></td>
    <td><code>array</code></td>
    <td> (wire: ruleId)</td>
</tr>
<tr id="parameter-rule_kind">
    <td><CopyableCode code="rule_kind" /></td>
    <td><code>string</code></td>
    <td> (wire: ruleKind)</td>
</tr>
<tr id="parameter-slug">
    <td><CopyableCode code="slug" /></td>
    <td><code>string</code></td>
    <td>The Team slug to perform the request on behalf of.</td>
</tr>
<tr id="parameter-start_timestamp">
    <td><CopyableCode code="start_timestamp" /></td>
    <td><code>integer</code></td>
    <td> (wire: startTimestamp)</td>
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
        { label: 'get', value: 'get' }
    ]}
>
<TabItem value="get">

Aggregate counts over the firewall actions matched by the same filters as `GET /v1/security/firewall/events`, without fetching any rows. Counts are of policies (mitigations), including ones that matched no requests.

```sql
SELECT
blocking_ips,
by_action,
by_action_type,
challenging_ips,
other,
total
FROM vercel.security.firewall_events_summary
WHERE project_id = '{{ project_id }}' -- required
AND start_timestamp = '{{ start_timestamp }}'
AND end_timestamp = '{{ end_timestamp }}'
AND hosts = '{{ hosts }}'
AND ip = '{{ ip }}'
AND is_active = '{{ is_active }}'
AND action = '{{ action }}'
AND action_type = '{{ action_type }}'
AND rule_kind = '{{ rule_kind }}'
AND rule_id = '{{ rule_id }}'
AND team_id = '{{ team_id }}'
AND slug = '{{ slug }}'
;
```
</TabItem>
</Tabs>
