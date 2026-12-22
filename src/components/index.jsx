import PropTypes from 'prop-types'
import React from 'react'
import {set, unset} from 'sanity'
import {FormField} from 'sanity/_dangerously_use_private_internals_that_do_not_follow_semver/lazy'

import {getVisualOptionsFromSchemaType} from '../normalizeVisualOptionsSchema'
import VisualOptions from './VisualOptions'

const createPatchFrom = (value) => {
  if (value === '') {
    return unset()
  }
  return set(value)
}

class VisualOptionsContainer extends React.Component {
  focus() {
    if (this.inputElement) {
      this.inputElement.focus()
    }
  }

  selectItem(item) {
    this.props.onChange(createPatchFrom(item))
  }

  render() {
    const {value, schemaType: type, level} = this.props

    return (
      <FormField
        label={type.title ? type.title : ''}
        description={type.description ? type.description : null}
        level={level}
      >
        <VisualOptions
          options={getVisualOptionsFromSchemaType(type)}
          showLabel={type.options?.showLabel}
          showTooltip={type.options?.showTooltip}
          size={type.options?.optionSize}
          shape={type.options?.shape}
          value={value}
          ref={(element) => (this.inputElement ? null : (this.inputElement = element))}
          onChange={(item) => this.selectItem(item)}
        />
      </FormField>
    )
  }
}

VisualOptionsContainer.propTypes = {
  value: PropTypes.string,
  options: PropTypes.shape({
    list: PropTypes.object,
  }),
  onChange: PropTypes.func.isRequired,
}

export default VisualOptionsContainer
