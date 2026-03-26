<script>
  let { dropoffLocationList } = $props();
</script>

<table>
  <thead>
    <tr>
      <th>Site Name</th>
      <th>Borough</th>
      <th>Site Address</th>
      <th>Open Months</th>
      <th>Open Hours</th>
    </tr>
  </thead>
  <tbody>
    {#each dropoffLocationList as row}
      <tr>
        <td>{row.food_scrap_drop_off_site}</td>
        <td>{row.borough}</td>
        <td>{row.location}</td>
        <td>{row.open_months}</td>
        <td>{row.operation_day_hours}</td>
      </tr>
    {/each}
  </tbody>
</table>

<style>
  table {
    width: 100%;
    border-collapse: collapse;
    font-size: 0.875rem;
  }

  th {
    text-align: left;
    padding: 0.5rem;
    border-bottom: 2px solid var(--color-dark-gray);
    font-weight: bold;
    text-transform: uppercase;
    font-size: 0.75rem;
    letter-spacing: 0.05em;
  }

  td {
    padding: 0.5rem;
    border-bottom: 1px solid #eee;
  }

  tr:hover {
    background-color: var(--color-light-gray);
  }
</style>