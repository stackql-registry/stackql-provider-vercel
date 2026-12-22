--- 
title: domain_availability
hide_title: false
hide_table_of_contents: false
keywords:
  - domain_availability
  - domains_registrar
  - vercel
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the domain_availability resource in the vercel domains_registrar service using SQL"
custom_edit_url: null
image: /img/stackql-vercel-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>domain_availability</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="domain_availability" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="vercel.domains_registrar.domain_availability" /></td></tr>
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
    <td><CopyableCode code="available" /></td>
    <td><code>boolean</code></td>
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
    <td><a href="#parameter-domain"><code>domain</code></a></td>
    <td><a href="#parameter-team_id"><code>team_id</code></a></td>
    <td>Get availability for a specific domain. If the domain is available, it can be purchased using the &#91;Buy a domain&#93;(https:​//vercel.com/docs/rest-api/reference/endpoints/domains-registrar/buy-a-domain) endpoint or the &#91;Buy multiple domains&#93;(https:​//vercel.com/docs/rest-api/reference/endpoints/domains-registrar/buy-multiple-domains) endpoint.</td>
</tr>
<tr>
    <td><a href="#search"><CopyableCode code="search" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-domains"><code>domains</code></a></td>
    <td><a href="#parameter-teamId"><code>teamId</code></a></td>
    <td>Start domain research here. Get registration availability and pricing for 1–200 exact domain names. Returns results in input order, with registration and renewal prices in USD for available domains. No authentication required.</td>
</tr>
<tr>
    <td><a href="#get_bulk"><CopyableCode code="get_bulk" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-domains"><code>domains</code></a></td>
    <td><a href="#parameter-teamId"><code>teamId</code></a></td>
    <td>Get availability for multiple domains. If the domains are available, they can be purchased using the &#91;Buy a domain&#93;(https:​//vercel.com/docs/rest-api/reference/endpoints/domains-registrar/buy-a-domain) endpoint or the &#91;Buy multiple domains&#93;(https:​//vercel.com/docs/rest-api/reference/endpoints/domains-registrar/buy-multiple-domains) endpoint.</td>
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
<tr id="parameter-domain">
    <td><CopyableCode code="domain" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-teamId">
    <td><CopyableCode code="teamId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-team_id">
    <td><CopyableCode code="team_id" /></td>
    <td><code>string</code></td>
    <td> (wire: teamId)</td>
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

Get availability for a specific domain. If the domain is available, it can be purchased using the [Buy a domain](https://vercel.com/docs/rest-api/reference/endpoints/domains-registrar/buy-a-domain) endpoint or the [Buy multiple domains](https://vercel.com/docs/rest-api/reference/endpoints/domains-registrar/buy-multiple-domains) endpoint.

```sql
SELECT
available
FROM vercel.domains_registrar.domain_availability
WHERE domain = '{{ domain }}' -- required
AND team_id = '{{ team_id }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="search"
    values={[
        { label: 'search', value: 'search' },
        { label: 'get_bulk', value: 'get_bulk' }
    ]}
>
<TabItem value="search">

Start domain research here. Get registration availability and pricing for 1–200 exact domain names. Returns results in input order, with registration and renewal prices in USD for available domains. No authentication required.

```sql
EXEC vercel.domains_registrar.domain_availability.search 
@teamId='{{ teamId }}' 
@@json=
'{
"domains": "{{ domains }}"
}'
;
```
</TabItem>
<TabItem value="get_bulk">

Get availability for multiple domains. If the domains are available, they can be purchased using the [Buy a domain](https://vercel.com/docs/rest-api/reference/endpoints/domains-registrar/buy-a-domain) endpoint or the [Buy multiple domains](https://vercel.com/docs/rest-api/reference/endpoints/domains-registrar/buy-multiple-domains) endpoint.

```sql
EXEC vercel.domains_registrar.domain_availability.get_bulk 
@teamId='{{ teamId }}' 
@@json=
'{
"domains": "{{ domains }}"
}'
;
```
</TabItem>
</Tabs>
