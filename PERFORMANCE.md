# Performance Optimization Report

## Phase 1: Initial Profiling (Baseline)

### 1. Sorting Countries
- **Commit Duration:** 3.8 s
- **Render Duration:** 404.5 ms
- **Flamegraph:** ![sort baseline](screenshots/baseline/sort-baseline.png)

### 2. Searching for a Country
- **Commit Duration:** 3.6 s
- **Render Duration:** 28.8 ms
- **Flamegraph:** ![search baseline](screenshots/baseline/search-baseline.png)

### 3. Selecting a Different Year
- **Commit Duration:** 3.8 s
- **Render Duration:** 443.9 ms
- **Flamegraph:** ![year baseline](screenshots/baseline/year-baseline.png)

### 4. Toggling Columns
- **Commit Duration:** 3.1 s
- **Render Duration:** 400.2 ms
- **Flamegraph:** ![column baseline](screenshots/baseline/column-baseline.png)

---

## Phase 2: Applied Optimizations

- ✅ `useMemo` for computed values: `filteredCountries` in `CountryList`, `years` and `availableColumns` in `App`, `yearDataMap` in `CountryCard`, `yearData` filter in `DataTable`
- ✅ `useCallback` for event handlers: all handlers in `App` wrapped with stable references
- ✅ `React.memo` for components: `CountryList`, `CountryCard`, `SearchBar`, `YearSelector`, `ColumnModal`, `DataTable`
- ✅ Proper key props: replaced array index with `country.id` in `CountryList` and `column` name in `DataTable`
- ✅ List virtualization: implemented `react-window` `FixedSizeList` for country cards rendering
- ✅ Functional state updates: all `setState` calls use updater function to avoid stale state

---

## Phase 3: Final Profiling (After Optimizations)

### 1. Sorting Countries
- **Commit Duration:** 1.8 s
- **Render Duration:** 70.5 ms
- **Improvement:** 82.6%
- **Flamegraph:** ![sort optimized](screenshots/optimized/sort-optimized.png)

### 2. Searching for a Country
- **Commit Duration:** 1.9 s
- **Render Duration:** 19.4 ms
- **Improvement:** 32.6%
- **Flamegraph:** ![search optimized](screenshots/optimized/search-optimized.png)

### 3. Selecting a Different Year
- **Commit Duration:** 2.4 s
- **Render Duration:** 87.8 ms
- **Improvement:** 80.2%
- **Flamegraph:** ![year optimized](screenshots/optimized/year-optimized.png)

### 4. Toggling Columns
- **Commit Duration:** 1.6 s
- **Render Duration:** 9.4 ms
- **Improvement:** 97.7%
- **Flamegraph:** ![column optimized](screenshots/optimized/column-optimized.png)

---

## Summary of Improvements

| Interaction      | Baseline (ms) | Optimized (ms) | Improvement |
| ---------------- | ------------- | -------------- | ----------- |
| Sort countries   | 404.5         | 70.5           | 82.6%       |
| Search countries | 28.8          | 19.4           | 32.6%       |
| Change year      | 443.9         | 87.8           | 80.2%       |
| Toggle column    | 400.2         | 9.4            | 97.7%       |
| **Average**      | **319.4**     | **46.8**       | **85.3%**   |

---

## Conclusion

After applying React performance optimizations, the average render duration decreased from **319.4 ms** to **46.8 ms** — an **85.3% improvement**. The most significant gains were achieved through:

1. **List virtualization** — rendering only visible items instead of all 250+ country cards
2. **React.memo** — preventing unnecessary re-renders of `CountryCard`, `SearchBar`, `YearSelector`, and `ColumnModal`
3. **useMemo** — caching expensive filter/sort computations in `CountryList`
4. **Proper keys** — enabling React to efficiently reconcile list changes

The application now feels significantly more responsive, especially when sorting countries and changing years.