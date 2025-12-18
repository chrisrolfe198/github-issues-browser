import { render, screen, fireEvent } from '@testing-library/react';
import SearchFilter from '@/components/SearchFilter';
import { IssueState } from '@/types/github';

describe('SearchFilter', () => {
  const mockOnSearchChange = jest.fn();
  const mockOnStateChange = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders search input and filter buttons', () => {
    render(
      <SearchFilter
        searchTerm=""
        onSearchChange={mockOnSearchChange}
        selectedState="OPEN"
        onStateChange={mockOnStateChange}
      />
    );

    expect(screen.getByLabelText('Search Issues')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Search by title or body...')).toBeInTheDocument();
    expect(screen.getByText('All')).toBeInTheDocument();
    expect(screen.getByText('Open')).toBeInTheDocument();
    expect(screen.getByText('Closed')).toBeInTheDocument();
  });

  it('calls onSearchChange when typing in search input', () => {
    render(
      <SearchFilter
        searchTerm=""
        onSearchChange={mockOnSearchChange}
        selectedState="OPEN"
        onStateChange={mockOnStateChange}
      />
    );

    const searchInput = screen.getByPlaceholderText('Search by title or body...');
    fireEvent.change(searchInput, { target: { value: 'test query' } });

    expect(mockOnSearchChange).toHaveBeenCalledWith('test query');
  });

  it('calls onStateChange when clicking filter buttons', () => {
    render(
      <SearchFilter
        searchTerm=""
        onSearchChange={mockOnSearchChange}
        selectedState="OPEN"
        onStateChange={mockOnStateChange}
      />
    );

    const allButton = screen.getByText('All');
    fireEvent.click(allButton);

    expect(mockOnStateChange).toHaveBeenCalledWith('ALL');
  });

  it('highlights the selected state button', () => {
    const { rerender } = render(
      <SearchFilter
        searchTerm=""
        onSearchChange={mockOnSearchChange}
        selectedState="OPEN"
        onStateChange={mockOnStateChange}
      />
    );

    const openButton = screen.getByText('Open');
    expect(openButton).toHaveStyle({ background: '#0969da' });

    rerender(
      <SearchFilter
        searchTerm=""
        onSearchChange={mockOnSearchChange}
        selectedState="CLOSED"
        onStateChange={mockOnStateChange}
      />
    );

    const closedButton = screen.getByText('Closed');
    expect(closedButton).toHaveStyle({ background: '#0969da' });
  });
});
