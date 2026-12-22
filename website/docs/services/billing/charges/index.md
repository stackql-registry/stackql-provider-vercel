--- 
title: charges
hide_title: false
hide_table_of_contents: false
keywords:
  - charges
  - billing
  - vercel
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the charges resource in the vercel billing service using SQL"
custom_edit_url: null
image: /img/stackql-vercel-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>charges</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="charges" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="vercel.billing.charges" /></td></tr>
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

Wrapper for non-JSON response bodies (jsonl, ndjson, streamed json, octet-stream): one row carrying the raw body text.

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
    <td><CopyableCode code="contents" /></td>
    <td><code>string</code></td>
    <td>Raw response body.</td>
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
    <td><a href="#parameter-from"><code>from</code></a>, <a href="#parameter-to"><code>to</code></a></td>
    <td><a href="#parameter-org_id"><code>org_id</code></a>, <a href="#parameter-team_id"><code>team_id</code></a>, <a href="#parameter-slug"><code>slug</code></a></td>
    <td>Returns the billing charge data in FOCUS v1.3 JSONL format for a specified Vercel team, within a date range specified by `from` and `to` query parameters. Supports 1-day granularity with a maximum date range of 1 year. Each charge covers one day starting at midnight in America/Los_Angeles, so `ChargePeriodStart` is 08:00 UTC in winter and 07:00 UTC in summer. The response is streamed as newline-delimited JSON (JSONL) and can be optionally compressed with gzip if the `Accept-Encoding: gzip` header is provided. Returns 200 with an empty body if a paid team or organization has no recorded charges in the requested range. If you expected charges, check the team (`teamId` or `slug`) or organization (`orgId`) you selected. `SkuId` is the stable product ID. For unmapped items, it is derived from the item identifier. Days with no cost and no usage for a product are omitted. `ServiceCategory` is the closest FOCUS service category, and `x_ServiceCategory` is the Vercel product category. `BillingAccountId` and `BillingAccountName` are the account that is invoiced: the organization for a team in an organization with Enterprise teams, otherwise the team. `SubAccountId` and `SubAccountName` are the team. With `orgId` instead of a team, returns a row per team and product in an organization with Enterprise teams, plus Organization (unallocated) rows for spend no single team used; this requires the OrgAdmin or OrgViewer role. A team in such an organization, including the one that holds its subscription, gets only its own rows. Those rows are not split by region or project, and `x_CostAttribution` marks how cost was split between teams. This is only available for Owner, Member, Developer, Security, Billing, and Enterprise Viewer roles for the supplied team. Requests are rate limited per team; the `X-RateLimit-Limit`, `X-RateLimit-Remaining`, and `X-RateLimit-Reset` response headers report the current limit. Returns a 503 with a `Retry-After` header, in seconds, when billing data is temporarily unavailable. The error code is `billing_data_rate_limited` when the billing provider is rate limiting requests and `billing_data_unavailable` when it is unreachable or failing. Retry after the given delay.</td>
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
<tr id="parameter-from">
    <td><CopyableCode code="from" /></td>
    <td><code>string</code></td>
    <td>Inclusive start of the date range as an ISO 8601 date-time string in UTC.</td>
</tr>
<tr id="parameter-to">
    <td><CopyableCode code="to" /></td>
    <td><code>string</code></td>
    <td>Exclusive end of the date range as an ISO 8601 date-time string in UTC.</td>
</tr>
<tr id="parameter-org_id">
    <td><CopyableCode code="org_id" /></td>
    <td><code>string</code></td>
    <td>The Organization identifier. Returns charges for every team in the organization, split by team, instead of a single team. Cannot be combined with `teamId` or `slug`. Requires the OrgAdmin or OrgViewer role. (wire: orgId)</td>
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
    defaultValue="list"
    values={[
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="list">

Returns the billing charge data in FOCUS v1.3 JSONL format for a specified Vercel team, within a date range specified by `from` and `to` query parameters. Supports 1-day granularity with a maximum date range of 1 year. Each charge covers one day starting at midnight in America/Los_Angeles, so `ChargePeriodStart` is 08:00 UTC in winter and 07:00 UTC in summer. The response is streamed as newline-delimited JSON (JSONL) and can be optionally compressed with gzip if the `Accept-Encoding: gzip` header is provided. Returns 200 with an empty body if a paid team or organization has no recorded charges in the requested range. If you expected charges, check the team (`teamId` or `slug`) or organization (`orgId`) you selected. `SkuId` is the stable product ID. For unmapped items, it is derived from the item identifier. Days with no cost and no usage for a product are omitted. `ServiceCategory` is the closest FOCUS service category, and `x_ServiceCategory` is the Vercel product category. `BillingAccountId` and `BillingAccountName` are the account that is invoiced: the organization for a team in an organization with Enterprise teams, otherwise the team. `SubAccountId` and `SubAccountName` are the team. With `orgId` instead of a team, returns a row per team and product in an organization with Enterprise teams, plus Organization (unallocated) rows for spend no single team used; this requires the OrgAdmin or OrgViewer role. A team in such an organization, including the one that holds its subscription, gets only its own rows. Those rows are not split by region or project, and `x_CostAttribution` marks how cost was split between teams. This is only available for Owner, Member, Developer, Security, Billing, and Enterprise Viewer roles for the supplied team. Requests are rate limited per team; the `X-RateLimit-Limit`, `X-RateLimit-Remaining`, and `X-RateLimit-Reset` response headers report the current limit. Returns a 503 with a `Retry-After` header, in seconds, when billing data is temporarily unavailable. The error code is `billing_data_rate_limited` when the billing provider is rate limiting requests and `billing_data_unavailable` when it is unreachable or failing. Retry after the given delay.

```sql
SELECT
contents
FROM vercel.billing.charges
WHERE from = '{{ from }}' -- required
AND to = '{{ to }}' -- required
AND org_id = '{{ org_id }}'
AND team_id = '{{ team_id }}'
AND slug = '{{ slug }}'
;
```
</TabItem>
</Tabs>
