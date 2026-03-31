<script>
  import { useDebounce } from 'runed';
  
  let value = $state('hello');
  const debounced = new useDebounce(() => value, 500);
</script>

<p>Runed: {debounced.current}</p>
