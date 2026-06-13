import { useMemo, memo } from 'react';
import { FixedSizeList as List } from 'react-window';
import type { Country } from '../../types';
import { CountryCard } from '../country-card/country-card';
import { getPopulationForYear, createYearDataMap } from '../../utils/data-transformers';

import styles from './country-list.module.css';

type CountryListProps = {
  countries: Country[];
  searchQuery: string;
  selectedColumns: string[];
  selectedRegion: string;
  selectedYear: number;
  sortField: 'name' | 'population';
  sortOrder: 'asc' | 'desc';
};

const ROW_HEIGHT = 220;

export const CountryList = memo(
  ({
    countries,
    searchQuery,
    selectedColumns,
    selectedRegion,
    selectedYear,
    sortField,
    sortOrder,
  }: CountryListProps) => {
    const filteredCountries = useMemo(() => {
      return countries
        .filter((c) => {
          const matchesSearch = c.id.toLowerCase().includes(searchQuery.toLowerCase());
          const matchesRegion =
            !selectedRegion || c.data.some((d) => d.region === selectedRegion);
          return matchesSearch && matchesRegion;
        })
        .sort((a, b) => {
          if (sortField === 'name') {
            return sortOrder === 'asc'
              ? a.id.localeCompare(b.id)
              : b.id.localeCompare(a.id);
          } else {
            const popA =
              getPopulationForYear(createYearDataMap(a.data), selectedYear) || 0;
            const popB =
              getPopulationForYear(createYearDataMap(b.data), selectedYear) || 0;
            return sortOrder === 'asc' ? popA - popB : popB - popA;
          }
        });
    }, [countries, searchQuery, selectedRegion, selectedYear, sortField, sortOrder]);

    if (filteredCountries.length === 0) {
      return <div className={styles.countryList}>No countries found</div>;
    }

    const Row = ({ index, style }: { index: number; style: React.CSSProperties }) => {
      const country = filteredCountries[index];
      return (
        <div style={style}>
          <CountryCard
            country={country}
            selectedYear={selectedYear}
            selectedColumns={selectedColumns}
          />
        </div>
      );
    };

    return (
      <div className={styles.countryList}>
        <List
          height={700}
          itemCount={filteredCountries.length}
          itemSize={ROW_HEIGHT}
          width="100%"
        >
          {Row}
        </List>
      </div>
    );
  }
);