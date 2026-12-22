--- 
title: budgets
hide_title: false
hide_table_of_contents: false
keywords:
  - budgets
  - ai_gateway
  - vercel
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the budgets resource in the vercel ai_gateway service using SQL"
custom_edit_url: null
image: /img/stackql-vercel-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>budgets</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="budgets" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="vercel.ai_gateway.budgets" /></td></tr>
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
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="quota_entity_id" /></td>
    <td><code>string</code></td>
    <td> (wire: quotaEntityId)</td>
</tr>
<tr>
    <td><CopyableCode code="scope_id" /></td>
    <td><code>string</code></td>
    <td>The native Vercel id of the scoped entity. Team/project ids already carry their prefix, so this equals `quotaEntityId` (`team_…` / `prj_…`); user and app scopes also use the quota entity id (`usr_&lt;userId&gt;` / `app_&lt;appId&gt;`); for the api-key scope it is the api key id (the `api_key_id_` prefix stripped). (wire: scopeId)</td>
</tr>
<tr>
    <td><CopyableCode code="active" /></td>
    <td><code>boolean</code></td>
    <td> (false, true)</td>
</tr>
<tr>
    <td><CopyableCode code="alert_thresholds" /></td>
    <td><code>array</code></td>
    <td> (wire: alertThresholds)</td>
</tr>
<tr>
    <td><CopyableCode code="archived" /></td>
    <td><code>boolean</code></td>
    <td> (false, true)</td>
</tr>
<tr>
    <td><CopyableCode code="created_at" /></td>
    <td><code>number</code></td>
    <td> (wire: createdAt)</td>
</tr>
<tr>
    <td><CopyableCode code="current_byok_spend" /></td>
    <td><code>number</code></td>
    <td> (wire: currentByokSpend)</td>
</tr>
<tr>
    <td><CopyableCode code="current_spend" /></td>
    <td><code>number</code></td>
    <td> (wire: currentSpend)</td>
</tr>
<tr>
    <td><CopyableCode code="expires_at" /></td>
    <td><code>number</code></td>
    <td>When a member's own budget change lapses and the user default applies again, in ms since the epoch. Absent means the budget is permanent. (wire: expiresAt)</td>
</tr>
<tr>
    <td><CopyableCode code="include_byok_in_quota" /></td>
    <td><code>boolean</code></td>
    <td> (false, true) (wire: includeByokInQuota)</td>
</tr>
<tr>
    <td><CopyableCode code="limit_amount" /></td>
    <td><code>number</code></td>
    <td> (wire: limitAmount)</td>
</tr>
<tr>
    <td><CopyableCode code="refresh_period" /></td>
    <td><code>string</code></td>
    <td> (daily, monthly, none, weekly) (wire: refreshPeriod)</td>
</tr>
<tr>
    <td><CopyableCode code="scope_type" /></td>
    <td><code>string</code></td>
    <td> (api-key, app, project, team, user) (wire: scopeType)</td>
</tr>
<tr>
    <td><CopyableCode code="source" /></td>
    <td><code>string</code></td>
    <td>Set when the row is inherited from the team's budget default. (default)</td>
</tr>
<tr>
    <td><CopyableCode code="updated_at" /></td>
    <td><code>number</code></td>
    <td> (wire: updatedAt)</td>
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
    <td></td>
    <td><a href="#parameter-scope_type"><code>scope_type</code></a>, <a href="#parameter-include_default_covered"><code>include_default_covered</code></a>, <a href="#parameter-limit"><code>limit</code></a>, <a href="#parameter-cursor"><code>cursor</code></a>, <a href="#parameter-team_id"><code>team_id</code></a>, <a href="#parameter-slug"><code>slug</code></a></td>
    <td>List the team's AI Gateway budgets (team/project/user/app scopes, plus default-covered api-key spend) as a flat list, optionally filtered by scope. Without `limit` or `cursor`, returns every budget. With either, returns one page ordered by `quotaEntityId` plus `nextCursor` (null on the last page) and `defaultCoveredCounts`. Paging still reads the full merge server-side: the gateway meter list it joins has no cursor.</td>
</tr>
<tr>
    <td><a href="#upsert"><CopyableCode code="upsert" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-scope_type"><code>scope_type</code></a></td>
    <td><a href="#parameter-team_id"><code>team_id</code></a>, <a href="#parameter-slug"><code>slug</code></a></td>
    <td>Create or update a team-, project-, user-, or app-scope AI Gateway budget. Set a total with `limitAmount`, or raise the current budget with `increaseBy`.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-scope_type"><code>scope_type</code></a></td>
    <td><a href="#parameter-project_id"><code>project_id</code></a>, <a href="#parameter-user_id"><code>user_id</code></a>, <a href="#parameter-app_id"><code>app_id</code></a>, <a href="#parameter-justification"><code>justification</code></a>, <a href="#parameter-team_id"><code>team_id</code></a>, <a href="#parameter-slug"><code>slug</code></a></td>
    <td>Archive a team-, project-, user-, or app-scope AI Gateway budget.</td>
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
<tr id="parameter-scope_type">
    <td><CopyableCode code="scope_type" /></td>
    <td><code>string</code></td>
    <td>The budget scope to archive. (wire: scopeType)</td>
</tr>
<tr id="parameter-app_id">
    <td><CopyableCode code="app_id" /></td>
    <td><code>string</code></td>
    <td>Required when scopeType is "app". The id of a Vercel App (`cl_…`). (wire: appId)</td>
</tr>
<tr id="parameter-cursor">
    <td><CopyableCode code="cursor" /></td>
    <td><code>string</code></td>
    <td>Opaque cursor returned by a prior call as nextCursor.</td>
</tr>
<tr id="parameter-include_default_covered">
    <td><CopyableCode code="include_default_covered" /></td>
    <td><code>string</code></td>
    <td>Whether to include rows inherited from a budget default (`source: "default"`). Defaults to true. (wire: includeDefaultCovered)</td>
</tr>
<tr id="parameter-justification">
    <td><CopyableCode code="justification" /></td>
    <td><code>string</code></td>
    <td>Why the budget is being changed, up to 500 characters. Recorded in the activity log and audit log drains, and sent in the ai-gateway.budget.updated webhook.</td>
</tr>
<tr id="parameter-limit">
    <td><CopyableCode code="limit" /></td>
    <td><code>integer</code></td>
    <td>Maximum number of budgets to return (capped at 200). Enables pagination.</td>
</tr>
<tr id="parameter-project_id">
    <td><CopyableCode code="project_id" /></td>
    <td><code>string</code></td>
    <td>Required when scopeType is "project". (wire: projectId)</td>
</tr>
<tr id="parameter-scope_type">
    <td><CopyableCode code="scope_type" /></td>
    <td><code>string</code></td>
    <td>Restrict the list to a single budget scope. (wire: scopeType)</td>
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
<tr id="parameter-user_id">
    <td><CopyableCode code="user_id" /></td>
    <td><code>string</code></td>
    <td>Required when scopeType is "user". (wire: userId)</td>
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

List the team's AI Gateway budgets (team/project/user/app scopes, plus default-covered api-key spend) as a flat list, optionally filtered by scope. Without `limit` or `cursor`, returns every budget. With either, returns one page ordered by `quotaEntityId` plus `nextCursor` (null on the last page) and `defaultCoveredCounts`. Paging still reads the full merge server-side: the gateway meter list it joins has no cursor.

```sql
SELECT
name,
quota_entity_id,
scope_id,
active,
alert_thresholds,
archived,
created_at,
current_byok_spend,
current_spend,
expires_at,
include_byok_in_quota,
limit_amount,
refresh_period,
scope_type,
source,
updated_at
FROM vercel.ai_gateway.budgets
WHERE scope_type = '{{ scope_type }}'
AND include_default_covered = '{{ include_default_covered }}'
AND limit = '{{ limit }}'
AND cursor = '{{ cursor }}'
AND team_id = '{{ team_id }}'
AND slug = '{{ slug }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="upsert"
    values={[
        { label: 'upsert', value: 'upsert' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="upsert">

Create or update a team-, project-, user-, or app-scope AI Gateway budget. Set a total with `limitAmount`, or raise the current budget with `increaseBy`.

```sql
INSERT INTO vercel.ai_gateway.budgets (
scope_type,
project_id,
user_id,
app_id,
limit_amount,
increase_by,
refresh_period,
include_byok_in_quota,
alert_thresholds,
justification,
team_id,
slug
)
SELECT 
'{{ scope_type }}' /* required */,
'{{ project_id }}',
'{{ user_id }}',
'{{ app_id }}',
{{ limit_amount }},
{{ increase_by }},
'{{ refresh_period }}',
{{ include_byok_in_quota }},
'{{ alert_thresholds }}',
'{{ justification }}',
'{{ team_id }}',
'{{ slug }}'
RETURNING
name,
quota_entity_id,
scope_id,
active,
alert_thresholds,
archived,
created_at,
current_byok_spend,
current_spend,
expires_at,
include_byok_in_quota,
limit_amount,
refresh_period,
scope_type,
source,
updated_at
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: budgets
  props:
    - name: scope_type
      value: "{{ scope_type }}"
      valid_values: ['team', 'project', 'user', 'app']
    - name: project_id
      value: "{{ project_id }}"
      description: |
        Required when scopeType is "project".
    - name: user_id
      value: "{{ user_id }}"
      description: |
        Required when scopeType is "user".
    - name: app_id
      value: "{{ app_id }}"
      description: |
        Required when scopeType is "app". The id of a Vercel App (\`cl_…\`).
    - name: limit_amount
      value: {{ limit_amount }}
      description: |
        Budget limit in dollars. Provide this or \`increaseBy\`, not both.
    - name: increase_by
      value: {{ increase_by }}
      description: |
        Dollars to add to the current budget, or to the scope's default when it has no budget of its own. Provide this or \`limitAmount\`, not both. Keeps the current refresh period and BYOK setting unless they are given.
    - name: refresh_period
      value: "{{ refresh_period }}"
      description: |
        Defaults to monthly with \`limitAmount\`; \`increaseBy\` keeps the current period. Ignored for a member's own change that lapses (\`expiresAt\`): it takes the user default's period.
      valid_values: ['daily', 'weekly', 'monthly', 'none']
    - name: include_byok_in_quota
      value: {{ include_byok_in_quota }}
      description: |
        Whether BYOK usage counts toward this budget.
    - name: alert_thresholds
      value:
        - {{ alert_thresholds }}
    - name: justification
      value: "{{ justification }}"
      description: |
        Why the budget is being changed, up to 500 characters. Recorded in the activity log and audit log drains, and sent in the ai-gateway.budget.updated webhook.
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


## `DELETE` examples

<Tabs
    defaultValue="delete"
    values={[
        { label: 'delete', value: 'delete' }
    ]}
>
<TabItem value="delete">

Archive a team-, project-, user-, or app-scope AI Gateway budget.

```sql
DELETE FROM vercel.ai_gateway.budgets
WHERE scope_type = '{{ scope_type }}' --required
AND project_id = '{{ project_id }}'
AND user_id = '{{ user_id }}'
AND app_id = '{{ app_id }}'
AND justification = '{{ justification }}'
AND team_id = '{{ team_id }}'
AND slug = '{{ slug }}'
;
```
</TabItem>
</Tabs>
