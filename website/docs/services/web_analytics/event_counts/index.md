--- 
title: event_counts
hide_title: false
hide_table_of_contents: false
keywords:
  - event_counts
  - web_analytics
  - vercel
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the event_counts resource in the vercel web_analytics service using SQL"
custom_edit_url: null
image: /img/stackql-vercel-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>event_counts</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="event_counts" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="vercel.web_analytics.event_counts" /></td></tr>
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
    <td><CopyableCode code="group_id" /></td>
    <td><code>string</code></td>
    <td> (wire: groupId)</td>
</tr>
<tr>
    <td><CopyableCode code="project_id" /></td>
    <td><code>string</code></td>
    <td> (wire: projectId)</td>
</tr>
<tr>
    <td><CopyableCode code="user_id" /></td>
    <td><code>string</code></td>
    <td> (wire: userId)</td>
</tr>
<tr>
    <td><CopyableCode code="visitor_id" /></td>
    <td><code>string</code></td>
    <td> (wire: visitorId)</td>
</tr>
<tr>
    <td><CopyableCode code="bot_name" /></td>
    <td><code>string</code></td>
    <td> (wire: botName)</td>
</tr>
<tr>
    <td><CopyableCode code="browser_name" /></td>
    <td><code>string</code></td>
    <td> (wire: browserName)</td>
</tr>
<tr>
    <td><CopyableCode code="event_name" /></td>
    <td><code>string</code></td>
    <td> (wire: eventName)</td>
</tr>
<tr>
    <td><CopyableCode code="os_name" /></td>
    <td><code>string</code></td>
    <td> (wire: osName)</td>
</tr>
<tr>
    <td><CopyableCode code="project_name" /></td>
    <td><code>string</code></td>
    <td> (wire: projectName)</td>
</tr>
<tr>
    <td><CopyableCode code="bot_category" /></td>
    <td><code>string</code></td>
    <td> (wire: botCategory)</td>
</tr>
<tr>
    <td><CopyableCode code="bot_status" /></td>
    <td><code>string</code></td>
    <td> (wire: botStatus)</td>
</tr>
<tr>
    <td><CopyableCode code="count" /></td>
    <td><code>number</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="country" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="device_type" /></td>
    <td><code>string</code></td>
    <td> (wire: deviceType)</td>
</tr>
<tr>
    <td><CopyableCode code="environment" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="event_data" /></td>
    <td><code>string</code></td>
    <td> (wire: eventData)</td>
</tr>
<tr>
    <td><CopyableCode code="flags" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="is_bot" /></td>
    <td><code>string</code></td>
    <td> (wire: isBot)</td>
</tr>
<tr>
    <td><CopyableCode code="referrer_hostname" /></td>
    <td><code>string</code></td>
    <td> (wire: referrerHostname)</td>
</tr>
<tr>
    <td><CopyableCode code="request_hostname" /></td>
    <td><code>string</code></td>
    <td> (wire: requestHostname)</td>
</tr>
<tr>
    <td><CopyableCode code="request_path" /></td>
    <td><code>string</code></td>
    <td> (wire: requestPath)</td>
</tr>
<tr>
    <td><CopyableCode code="route" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="utm_campaign" /></td>
    <td><code>string</code></td>
    <td> (wire: utmCampaign)</td>
</tr>
<tr>
    <td><CopyableCode code="utm_content" /></td>
    <td><code>string</code></td>
    <td> (wire: utmContent)</td>
</tr>
<tr>
    <td><CopyableCode code="utm_medium" /></td>
    <td><code>string</code></td>
    <td> (wire: utmMedium)</td>
</tr>
<tr>
    <td><CopyableCode code="utm_source" /></td>
    <td><code>string</code></td>
    <td> (wire: utmSource)</td>
</tr>
<tr>
    <td><CopyableCode code="utm_term" /></td>
    <td><code>string</code></td>
    <td> (wire: utmTerm)</td>
</tr>
<tr>
    <td><CopyableCode code="visitors" /></td>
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
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-project_id"><code>project_id</code></a></td>
    <td><a href="#parameter-since"><code>since</code></a>, <a href="#parameter-until"><code>until</code></a>, <a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-team_id"><code>team_id</code></a>, <a href="#parameter-slug"><code>slug</code></a></td>
    <td>Counts the number of custom events on a project (production only), since Web Analytics was enabled. Results can be filtered on supported dimensions.</td>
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
    <td>The project identifier or the project name (wire: projectId)</td>
</tr>
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td>OData-compliant filter. Encode the value when sending it in a URL.  Allows filtering on one or multiple dimensions.  Supported dimensions: country, deviceType, environment, requestPath, referrerHostname, osName, browserName, route, utmSource, utmMedium, utmCampaign, utmContent, utmTerm, eventName.  JSON dimensions filtered by key: flags/&lt;name&gt;, eventData/&lt;property&gt;, for example eventData/plan eq 'pro'. Wrap keys containing characters other than letters, digits, and underscores in single quotes, for example flags/'my-flag' eq 'true'.  Supported operations include eq, ne, in, and logical operators and, or, not with parentheses. Functions such as startswith are supported by the OData parser.</td>
</tr>
<tr id="parameter-since">
    <td><CopyableCode code="since" /></td>
    <td><code></code></td>
    <td>Timestamp in milliseconds, or a valid Date string.  Selects data from (including) this date and time. Will be adjusted according to the desired time granularity.</td>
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
<tr id="parameter-until">
    <td><CopyableCode code="until" /></td>
    <td><code></code></td>
    <td>Timestamp in milliseconds, or a valid Date string.  Selects data until (including) this date. Will be adjusted according to the desired time granularity.</td>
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

Counts the number of custom events on a project (production only), since Web Analytics was enabled. Results can be filtered on supported dimensions.

```sql
SELECT
group_id,
project_id,
user_id,
visitor_id,
bot_name,
browser_name,
event_name,
os_name,
project_name,
bot_category,
bot_status,
count,
country,
device_type,
environment,
event_data,
flags,
is_bot,
referrer_hostname,
request_hostname,
request_path,
route,
utm_campaign,
utm_content,
utm_medium,
utm_source,
utm_term,
visitors
FROM vercel.web_analytics.event_counts
WHERE project_id = '{{ project_id }}' -- required
AND since = '{{ since }}'
AND until = '{{ until }}'
AND filter = '{{ filter }}'
AND team_id = '{{ team_id }}'
AND slug = '{{ slug }}'
;
```
</TabItem>
</Tabs>
