--- 
title: api_key_quotas
hide_title: false
hide_table_of_contents: false
keywords:
  - api_key_quotas
  - ai_gateway
  - vercel
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the api_key_quotas resource in the vercel ai_gateway service using SQL"
custom_edit_url: null
image: /img/stackql-vercel-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>api_key_quotas</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="api_key_quotas" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="vercel.ai_gateway.api_key_quotas" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

`SELECT` not supported for this resource, use `SHOW METHODS` to view available operations for the resource.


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
    <td><a href="#update"><CopyableCode code="update" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-api_key_id"><code>api_key_id</code></a></td>
    <td></td>
    <td>Set, change, or remove the AI Gateway budget on an API key. Creates the budget if the key does not have one.</td>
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
<tr id="parameter-api_key_id">
    <td><CopyableCode code="api_key_id" /></td>
    <td><code>string</code></td>
    <td>The ID of the API key whose quota should be updated.</td>
</tr>
</tbody>
</table>

## `UPDATE` examples

<Tabs
    defaultValue="update"
    values={[
        { label: 'update', value: 'update' }
    ]}
>
<TabItem value="update">

Set, change, or remove the AI Gateway budget on an API key. Creates the budget if the key does not have one.

```sql
UPDATE vercel.ai_gateway.api_key_quotas
SET 
limit_amount = {{ limit_amount }},
include_byok_in_quota = {{ include_byok_in_quota }},
refresh_period = '{{ refresh_period }}',
active = {{ active }},
archived = {{ archived }},
alert_thresholds = '{{ alert_thresholds }}',
justification = '{{ justification }}'
WHERE 
api_key_id = '{{ api_key_id }}' --required
RETURNING
api_key,
quota;
```
</TabItem>
</Tabs>
